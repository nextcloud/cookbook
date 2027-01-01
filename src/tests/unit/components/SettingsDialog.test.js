// SPDX-FileCopyrightText: 2026 Nextcloud cookbook contributors
//
// SPDX-License-Identifier: AGPL-3.0-only OR AGPL-3.0-or-later

import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils';
import { emit } from '@nextcloud/event-bus';

const slotStub = {
    default: { render: (component) => component.$slots.default?.() },
};
const update = vi.fn();
const showSimpleAlertModal = vi.fn();
const legacyStore = {
    config: {
        print_image: true,
        visibleInfoBlocks: {},
        measurement_mode: 'metric',
        update_interval: 5,
        folder: '/Recipes',
    },
    localSettings: { showFiltersInRecipeList: true },
    setConfig: vi.fn(),
    setShowFiltersInRecipeList: vi.fn(),
};

vi.mock('cookbook/js/api-interface', () => ({
    default: { config: { measurementMode: { update } } },
}));
vi.mock('cookbook/js/modals', () => ({ showSimpleAlertModal }));
vi.mock('cookbook/js/logging', () => ({ enableLogging: () => {} }));
vi.mock('cookbook/store', () => ({ useLegacyStore: () => legacyStore }));
vi.mock('vue-router', () => ({ useRoute: () => ({}), useRouter: () => ({}) }));
vi.mock('@nextcloud/dialogs', () => ({}));
vi.mock('@nextcloud/vue/components/NcAppSettingsDialog', () => slotStub);
vi.mock('@nextcloud/vue/components/NcAppSettingsSection', () => slotStub);
vi.mock('@nextcloud/vue/components/NcButton', () => slotStub);
vi.mock('@nextcloud/vue/components/NcLoadingIcon', () => slotStub);

window.t = (app, text) => text;

const { default: SettingsDialog } =
    await import('cookbook/components/Modals/SettingsDialog.vue');
const { SHOW_SETTINGS_EVENT } =
    await import('cookbook/composables/useSettingsDialog');

enableAutoUnmount(afterEach);

const openSettings = async () => {
    const wrapper = mount(SettingsDialog);
    emit(SHOW_SETTINGS_EVENT);
    await flushPromises();
    return wrapper.get('#measurement-mode');
};

describe('SettingsDialog measurement mode', () => {
    beforeEach(() => {
        vi.clearAllMocks();
        update.mockResolvedValue();
    });

    test('saves the selected mode once', async () => {
        const select = await openSettings();

        await select.setValue('kitchen');
        await flushPromises();

        expect(update.mock.calls).toEqual([['kitchen']]);
        expect(legacyStore.setConfig.mock.calls).toEqual([
            [
                {
                    config: {
                        ...legacyStore.config,
                        measurement_mode: 'kitchen',
                    },
                },
            ],
        ]);
        expect(showSimpleAlertModal).not.toHaveBeenCalled();
    });

    test('goes back to the previous mode after a failed save without saving again', async () => {
        update.mockRejectedValueOnce(new Error('offline'));
        const select = await openSettings();

        await select.setValue('kitchen');
        await flushPromises();

        expect(select.element.value).toBe('metric');
        expect(legacyStore.setConfig).not.toHaveBeenCalled();
        expect(update.mock.calls).toEqual([['kitchen']]);
        expect(showSimpleAlertModal).toHaveBeenCalledTimes(1);

        await select.setValue('kitchen');
        await flushPromises();

        expect(update).toHaveBeenCalledTimes(2);
        expect(select.element.value).toBe('kitchen');
    });

    test('cannot be changed while a save is running', async () => {
        let finishSave;
        update.mockReturnValue(
            new Promise((resolve) => {
                finishSave = resolve;
            }),
        );
        const select = await openSettings();

        await select.setValue('kitchen');
        expect(select.element.disabled).toBe(true);

        finishSave();
        await flushPromises();
        expect(select.element.disabled).toBe(false);
    });
});
