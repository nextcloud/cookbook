/**
 * Client for the cross-app shopping-list contract (v1).
 *
 * Any installed app can act as a shopping-list provider by advertising itself
 * under `capabilities.shoppinglist.providers.<appId>`; Cookbook only talks to
 * the endpoints the capability names, so it never depends on a given provider.
 * Specification: https://github.com/JbIPS/nextcloud-shoppinglist-contract
 */

import axios from '@nextcloud/axios';
import { getCapabilities } from '@nextcloud/capabilities';
import { getRootUrl } from '@nextcloud/router';
import { generateUrl } from '@nextcloud/router';

export const SUPPORTED_VERSION = 1;

/** Contract limit on items per request. */
export const MAX_ITEMS = 200;

const headerPrefix = '## ';

const ocsConfig = {
    headers: {
        'OCS-APIRequest': 'true',
        Accept: 'application/json',
    },
};

/**
 * @typedef {object} ShoppingListProvider
 * @property {string} id App id of the provider
 * @property {string} name Display name
 * @property {number} version Contract version
 * @property {{ lists: string, addItems: string }} endpoints Paths relative to the web root
 */

/**
 * The installed providers that speak a contract version Cookbook supports.
 *
 * @param {object} [capabilities] Capabilities to read, for tests; defaults to the server's
 * @returns {ShoppingListProvider[]}
 */
export function getProviders(capabilities = undefined) {
    let caps = capabilities;
    if (caps === undefined) {
        try {
            caps = getCapabilities();
        } catch {
            return [];
        }
    }
    const providers = caps?.shoppinglist?.providers;
    if (!providers || typeof providers !== 'object') {
        return [];
    }
    return Object.entries(providers)
        .filter(
            ([, p]) =>
                p &&
                p.version === SUPPORTED_VERSION &&
                typeof p.endpoints?.lists === 'string' &&
                typeof p.endpoints?.addItems === 'string',
        )
        .map(([id, p]) => ({
            id,
            name: typeof p.name === 'string' && p.name ? p.name : id,
            version: p.version,
            endpoints: {
                lists: p.endpoints.lists,
                addItems: p.endpoints.addItems,
            },
        }))
        .sort((a, b) => a.name.localeCompare(b.name));
}

/**
 * Full URL of a provider endpoint path, which is relative to the web root.
 *
 * @param {string} path Endpoint path from the capability
 * @returns {string}
 */
function endpointUrl(path) {
    return `${getRootUrl()}${path.startsWith('/') ? '' : '/'}${path}`;
}

/**
 * The lists of a provider the current user can add items to.
 *
 * @param {ShoppingListProvider} provider
 * `household` is optional in the contract; a missing or null one becomes ''.
 *
 * @returns {Promise<{ id: string, name: string, household: string }[]>}
 */
export async function getLists(provider) {
    const response = await axios.get(
        endpointUrl(provider.endpoints.lists),
        ocsConfig,
    );
    const lists = response.data?.ocs?.data;
    return Array.isArray(lists)
        ? lists.map((l) => ({
              id: String(l.id),
              name: String(l.name ?? ''),
              household: String(l.household ?? ''),
          }))
        : [];
}

/**
 * Add items to one of a provider's lists.
 *
 * @param {ShoppingListProvider} provider
 * @param {string} listId Id from {@link getLists}
 * @param {object[]} items Contract items, see {@link buildItems}
 * @returns {Promise<{ items: { id: string, merged: boolean }[], count: number }>}
 *   One entry per sent item, in order; `merged` when the provider merged it
 *   into an item already on the list.
 */
export async function addItems(provider, listId, items) {
    const url = endpointUrl(
        provider.endpoints.addItems.replace(
            '{listId}',
            encodeURIComponent(listId),
        ),
    );
    const response = await axios.post(url, { items }, ocsConfig);
    return response.data?.ocs?.data ?? { items: [], count: 0 };
}

/**
 * Ingredient lines worth sending: subgroup headers and blank lines dropped.
 *
 * @param {string[]} ingredients Ingredient lines as in the recipe
 * @returns {string[]}
 */
export function sendableIngredients(ingredients) {
    return (ingredients ?? [])
        .map((i) => String(i).trim())
        .filter((i) => i !== '' && !i.startsWith(headerPrefix));
}

/**
 * Contract items for ingredient lines of a recipe.
 *
 * @param {string[]} ingredients Ingredient lines to send
 * @param {{ id: string|number, name: string }} recipe The recipe they come from
 * @returns {object[]}
 */
export function buildItems(ingredients, recipe) {
    const source = {
        app: 'cookbook',
        id: String(recipe.id),
        label: recipe.name,
        url: generateUrl(`/apps/cookbook/#/recipe/${recipe.id}`),
    };
    // TODO parse quantity/unit: ingredient parsing is out of scope for the
    // PoC, so only `raw` is sent and the provider uses it as the item name.
    return ingredients.map((raw) => ({ raw, source }));
}

/**
 * A user-facing message for a failed provider request.
 *
 * @param {unknown} error Error thrown by axios
 * @param {(app: string, text: string, vars?: Record<string, unknown>) => string} t Translation function
 * @returns {string}
 */
export function errorMessage(error, t) {
    const status = error?.response?.status;
    const detail = error?.response?.data?.ocs?.meta?.message;
    switch (status) {
        case 400:
            return detail
                ? t(
                      'cookbook',
                      'The shopping list rejected the items: {detail}',
                      { detail },
                  )
                : t('cookbook', 'The shopping list rejected the items.');
        case 401:
        case 403:
            return t(
                'cookbook',
                'You are not allowed to add items to this list.',
            );
        case 404:
            return t('cookbook', 'This shopping list no longer exists.');
        case 501:
            return t(
                'cookbook',
                'This shopping list app needs a newer version of Cookbook.',
            );
        default:
            return t('cookbook', 'Could not reach the shopping list app.');
    }
}
