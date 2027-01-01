// SPDX-FileCopyrightText: 2026 Nextcloud cookbook contributors
//
// SPDX-License-Identifier: AGPL-3.0-only OR AGPL-3.0-or-later

import axios from '@nextcloud/axios';

import { generateUrl } from '@nextcloud/router';

const instance = axios;

const baseUrl = `${generateUrl('apps/cookbook')}/webapp`;

const apiInterfaceConfig = {
    app: null,
};

export function setApp(app) {
    apiInterfaceConfig.app = app;
}

function redactSensitiveData(value) {
    if (typeof value === 'string') {
        if (value.startsWith('{') || value.startsWith('[')) {
            try {
                return JSON.stringify(redactSensitiveData(JSON.parse(value)));
            } catch {
                return value;
            }
        }
        return value;
    }
    if (!value || typeof value !== 'object') {
        return value;
    }
    if (Array.isArray(value)) {
        return value.map(redactSensitiveData);
    }
    const copy = {};
    for (const [key, val] of Object.entries(value)) {
        if (
            /^(password|pass|token|refreshToken|accessToken|authorization)$/i.test(
                key,
            )
        ) {
            copy[key] = '[REDACTED]';
        } else {
            copy[key] = redactSensitiveData(val);
        }
    }
    return copy;
}

function sanitizeAxiosLogObject(obj) {
    if (!obj || typeof obj !== 'object') {
        return obj;
    }
    const sanitized = { ...obj };
    if (sanitized.data !== undefined) {
        sanitized.data = redactSensitiveData(sanitized.data);
    }
    if (sanitized.headers !== undefined) {
        sanitized.headers = redactSensitiveData(sanitized.headers);
    }
    if (sanitized.config !== undefined) {
        sanitized.config = sanitizeAxiosLogObject(sanitized.config);
    }
    if (sanitized.response !== undefined) {
        sanitized.response = sanitizeAxiosLogObject(sanitized.response);
    }
    if (sanitized.request !== undefined) {
        sanitized.request = '[XMLHttpRequest]';
    }
    return sanitized;
}

// Add a debug log for every request
instance.interceptors.request.use((config) => {
    apiInterfaceConfig.app.$log.debug(
        `[axios] Making "${config.method}" request to "${config.url}"`,
        sanitizeAxiosLogObject(config),
    );
    const contentType = config.headers['Content-Type'];
    if (
        contentType &&
        !['application/json', 'text/json'].includes(contentType)
    ) {
        apiInterfaceConfig.app.$log.warn(
            `[axios] Request to "${config.url}" is using Content-Type "${contentType}", not JSON`,
        );
    }
    return config;
});

instance.interceptors.response.use(
    (response) => {
        apiInterfaceConfig.app.$log.debug(
            '[axios] Received response',
            sanitizeAxiosLogObject(response),
        );
        return response;
    },
    (error) => {
        apiInterfaceConfig.app.$log.warn(
            '[axios] Received error',
            sanitizeAxiosLogObject(error),
        );
        return Promise.reject(error);
    },
);

axios.defaults.headers.common.Accept = 'application/json';

function createNewRecipe(recipe) {
    return instance.post(`${baseUrl}/recipes`, recipe);
}

function getRecipe(id) {
    return instance.get(`${baseUrl}/recipes/${id}`);
}

function getAllRecipes() {
    return instance.get(`${baseUrl}/recipes`);
}

function getAllRecipesOfCategory(categoryName) {
    return instance.get(`${baseUrl}/category/${categoryName}`);
}

function getAllRecipesWithTag(tags) {
    return instance.get(`${baseUrl}/tags/${tags}`);
}

function searchRecipes(search) {
    return instance.get(`${baseUrl}/search/${search}`);
}

function updateRecipe(id, recipe) {
    return instance.put(`${baseUrl}/recipes/${id}`, recipe);
}

function deleteRecipe(id) {
    return instance.delete(`${baseUrl}/recipes/${id}`);
}

function importRecipe(url) {
    return instance.post(`${baseUrl}/import`, `url=${url}`);
}

function getAllCategories() {
    return instance.get(`${baseUrl}/categories`);
}

function updateCategoryName(oldName, newName) {
    return instance.put(`${baseUrl}/category/${encodeURIComponent(oldName)}`, {
        name: newName,
    });
}

function getAllKeywords() {
    return instance.get(`${baseUrl}/keywords`);
}

function getConfig() {
    return instance.get(`${baseUrl}/config`);
}

function updatePrintImageSetting(enabled) {
    return instance.post(`${baseUrl}/config`, { print_image: enabled ? 1 : 0 });
}

function updateBringEnabledSetting(enabled) {
    return instance.post(`${baseUrl}/config`, {
        bring_enabled: enabled ? 1 : 0,
    });
}

function updateUpdateInterval(newInterval) {
    return instance.post(`${baseUrl}/config`, { update_interval: newInterval });
}

function updateRecipeDirectory(newDir) {
    return instance.post(`${baseUrl}/config`, { folder: newDir });
}

function updateVisibleInfoBlocks(visibleInfoBlocks) {
    return instance.post(`${baseUrl}/config`, { visibleInfoBlocks });
}

function reindex() {
    return instance.post(`${baseUrl}/reindex`);
}

export default {
    recipes: {
        create: createNewRecipe,
        getAll: getAllRecipes,
        get: getRecipe,
        allInCategory: getAllRecipesOfCategory,
        allWithTag: getAllRecipesWithTag,
        search: searchRecipes,
        update: updateRecipe,
        delete: deleteRecipe,
        import: importRecipe,
        reindex,
    },
    categories: {
        getAll: getAllCategories,
        update: updateCategoryName,
    },
    keywords: {
        getAll: getAllKeywords,
    },
    config: {
        get: getConfig,
        directory: {
            update: updateRecipeDirectory,
        },
        printImage: {
            update: updatePrintImageSetting,
        },
        bringEnabled: {
            update: updateBringEnabledSetting,
        },
        updateInterval: {
            update: updateUpdateInterval,
        },
        visibleInfoBlocks: {
            update: updateVisibleInfoBlocks,
        },
    },
};
