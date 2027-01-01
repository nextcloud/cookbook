const axiosMock = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));
const capabilitiesMock = vi.hoisted(() => ({ getCapabilities: vi.fn() }));

vi.mock('@nextcloud/axios', () => ({ default: axiosMock }));
vi.mock('@nextcloud/capabilities', () => capabilitiesMock);
vi.mock('@nextcloud/router', () => ({
    getRootUrl: () => '/nc',
    generateUrl: (url) => `/nc/index.php${url}`,
}));

const {
    addItems,
    buildItems,
    errorMessage,
    getLists,
    getProviders,
    sendableIngredients,
} = await import('cookbook/js/shopping-list');

const pantry = {
    version: 1,
    name: 'Pantry',
    endpoints: {
        lists: '/ocs/v2.php/apps/pantry/api/shoppinglist/v1/lists',
        addItems:
            '/ocs/v2.php/apps/pantry/api/shoppinglist/v1/lists/{listId}/items',
    },
};

const t = (app, text, vars = {}) =>
    text.replace(/{(\w+)}/g, (_, k) => String(vars[k] ?? `{${k}}`));

beforeEach(() => {
    vi.resetAllMocks();
});

describe('getProviders', () => {
    test('reads providers from the capabilities', () => {
        capabilitiesMock.getCapabilities.mockReturnValue({
            shoppinglist: { providers: { pantry } },
        });
        expect(getProviders()).toEqual([
            {
                id: 'pantry',
                name: 'Pantry',
                version: 1,
                endpoints: pantry.endpoints,
            },
        ]);
    });

    test('keeps every v1 provider, sorted by name', () => {
        const dummy = { ...pantry, name: 'Dummy list' };
        const providers = getProviders({
            shoppinglist: { providers: { pantry, slprovider_dummy: dummy } },
        });
        expect(providers.map((p) => p.id)).toEqual([
            'slprovider_dummy',
            'pantry',
        ]);
    });

    test('ignores providers of another version or without endpoints', () => {
        const providers = getProviders({
            shoppinglist: {
                providers: {
                    pantry,
                    future: { ...pantry, version: 2 },
                    broken: { version: 1, name: 'Broken' },
                    nothing: null,
                },
            },
        });
        expect(providers.map((p) => p.id)).toEqual(['pantry']);
    });

    test('falls back to the app id when there is no name', () => {
        const [provider] = getProviders({
            shoppinglist: { providers: { pantry: { ...pantry, name: '' } } },
        });
        expect(provider.name).toBe('pantry');
    });

    test.each([
        ['no capability', {}],
        ['no providers', { shoppinglist: {} }],
        ['malformed providers', { shoppinglist: { providers: 'pantry' } }],
    ])('returns nothing with %s', (_, caps) => {
        expect(getProviders(caps)).toEqual([]);
    });

    test('returns nothing when capabilities cannot be read', () => {
        capabilitiesMock.getCapabilities.mockImplementation(() => {
            throw new Error('no initial state');
        });
        expect(getProviders()).toEqual([]);
    });
});

describe('requests', () => {
    const [provider] = getProviders({
        shoppinglist: { providers: { pantry } },
    });

    test('getLists calls the provider endpoint under the web root', async () => {
        axiosMock.get.mockResolvedValue({
            data: {
                ocs: {
                    data: [{ id: 12, name: 'Courses', household: 'Maison' }],
                },
            },
        });
        await expect(getLists(provider)).resolves.toEqual([
            { id: '12', name: 'Courses', household: 'Maison' },
        ]);
        expect(axiosMock.get).toHaveBeenCalledWith(
            '/nc/ocs/v2.php/apps/pantry/api/shoppinglist/v1/lists',
            { headers: expect.objectContaining({ 'OCS-APIRequest': 'true' }) },
        );
    });

    test('addItems substitutes the list id and posts the items', async () => {
        axiosMock.post.mockResolvedValue({
            data: {
                ocs: {
                    data: { items: [{ id: '987', merged: true }], count: 1 },
                },
            },
        });
        const items = [{ raw: '200 g de farine' }];
        await expect(addItems(provider, '12', items)).resolves.toEqual({
            items: [{ id: '987', merged: true }],
            count: 1,
        });
        expect(axiosMock.post).toHaveBeenCalledWith(
            '/nc/ocs/v2.php/apps/pantry/api/shoppinglist/v1/lists/12/items',
            { items },
            { headers: expect.objectContaining({ 'OCS-APIRequest': 'true' }) },
        );
    });

    test('addItems encodes the list id', async () => {
        axiosMock.post.mockResolvedValue({ data: { ocs: { data: {} } } });
        await addItems(provider, 'a/b', [{ raw: 'x' }]);
        expect(axiosMock.post.mock.calls[0][0]).toContain('/lists/a%2Fb/items');
    });
});

describe('items', () => {
    test('sendableIngredients drops headers and blank lines', () => {
        expect(
            sendableIngredients([
                '## Pâte',
                '200 g de farine',
                '  ',
                ' 3 œufs ',
            ]),
        ).toEqual(['200 g de farine', '3 œufs']);
    });

    test('sendableIngredients drops whitespace-only subgroup headers', () => {
        expect(sendableIngredients(['##  ', '200 g de farine'])).toEqual([
            '200 g de farine',
        ]);
    });

    test('buildItems sends raw lines with their recipe as source', () => {
        expect(
            buildItems(['200 g de farine'], { id: 42, name: 'Crêpes' }),
        ).toEqual([
            {
                raw: '200 g de farine',
                source: {
                    app: 'cookbook',
                    id: '42',
                    label: 'Crêpes',
                    url: '/nc/index.php/apps/cookbook/#/recipe/42',
                },
            },
        ]);
    });
});

describe('errorMessage', () => {
    const failure = (status, message) => ({
        response: { status, data: { ocs: { meta: { message } } } },
    });

    test.each([
        [400, 'The shopping list rejected the items: items[0].raw is required'],
        [403, 'You are not allowed to add items to this list.'],
        [404, 'This shopping list no longer exists.'],
        [501, 'This shopping list app needs a newer version of Cookbook.'],
        [500, 'Could not reach the shopping list app.'],
    ])('explains a %i', (status, expected) => {
        expect(
            errorMessage(failure(status, 'items[0].raw is required'), t),
        ).toBe(expected);
    });

    test('explains a network error', () => {
        expect(errorMessage(new Error('Network Error'), t)).toBe(
            'Could not reach the shopping list app.',
        );
    });
});
