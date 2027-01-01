<template>
    <NcDialog
        :open="open"
        :name="t('cookbook', 'Send to shopping list')"
        size="normal"
        class="shopping-list-dialog"
        @update:open="onUpdateOpen"
    >
        <div class="shopping-list-dialog__content">
            <div v-if="providers.length > 1" class="form-group">
                <NcSelect
                    v-model="selectedProvider"
                    input-id="shoppingListProviderInput"
                    :input-label="t('cookbook', 'Shopping list app')"
                    :options="providerOptions"
                    :clearable="false"
                    :disabled="isSending"
                />
            </div>

            <div class="form-group">
                <NcSelect
                    v-model="selectedList"
                    input-id="shoppingListListInput"
                    :input-label="t('cookbook', 'List')"
                    :options="listOptions"
                    :loading="isLoadingLists"
                    :clearable="false"
                    :disabled="isSending || isLoadingLists"
                    :placeholder="
                        isLoadingLists
                            ? t('cookbook', 'Loading…')
                            : t('cookbook', 'Choose a list')
                    "
                />
                <NcNoteCard v-if="listsError" type="error">
                    {{ listsError }}
                </NcNoteCard>
                <NcNoteCard
                    v-else-if="!isLoadingLists && listOptions.length === 0"
                    type="info"
                >
                    {{
                        t(
                            'cookbook',
                            'You have no list you can add items to in this app.',
                        )
                    }}
                </NcNoteCard>
            </div>

            <fieldset class="ingredients">
                <legend>
                    {{ t('cookbook', 'Ingredients to send') }}
                    <span class="ingredients__count">
                        {{
                            t('cookbook', '{selected} of {total}', {
                                selected: selectedCount,
                                total: ingredients.length,
                            })
                        }}
                    </span>
                </legend>
                <p class="ingredients__hint">
                    {{ t('cookbook', 'Untick what you already have at home.') }}
                </p>
                <ul>
                    <li v-for="(ingredient, idx) in ingredients" :key="idx">
                        <NcCheckboxRadioSwitch
                            v-model="checked[idx]"
                            :disabled="isSending"
                        >
                            {{ ingredient }}
                        </NcCheckboxRadioSwitch>
                    </li>
                </ul>
            </fieldset>
        </div>

        <template #actions>
            <NcButton :disabled="isSending" @click="close">
                {{ t('cookbook', 'Cancel') }}
            </NcButton>
            <NcButton variant="primary" :disabled="!canSend" @click="send">
                <template #icon>
                    <NcLoadingIcon v-if="isSending" :size="20" />
                    <CartIcon v-else :size="20" />
                </template>
                {{
                    n(
                        'cookbook',
                        'Send %n item',
                        'Send %n items',
                        selectedCount,
                    )
                }}
            </NcButton>
        </template>
    </NcDialog>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import NcButton from '@nextcloud/vue/components/NcButton';
import NcCheckboxRadioSwitch from '@nextcloud/vue/components/NcCheckboxRadioSwitch';
import NcDialog from '@nextcloud/vue/components/NcDialog';
import NcLoadingIcon from '@nextcloud/vue/components/NcLoadingIcon';
import NcNoteCard from '@nextcloud/vue/components/NcNoteCard';
import NcSelect from '@nextcloud/vue/components/NcSelect';
import { showError, showSuccess } from '@nextcloud/dialogs';
import CartIcon from 'icons/CartArrowDown.vue';

import {
    MAX_ITEMS,
    addItems,
    buildItems,
    errorMessage,
    getLists,
} from 'cookbook/js/shopping-list';

interface Provider {
    id: string;
    name: string;
    version: number;
    endpoints: { lists: string; addItems: string };
}
interface ProviderOption {
    id: string;
    label: string;
    provider: Provider;
}
interface ListOption {
    id: string;
    label: string;
}

const props = defineProps<{
    open: boolean;
    providers: Provider[];
    ingredients: string[];
    recipe: { id: string | number; name: string };
}>();
const emit = defineEmits<{ (e: 'update:open', value: boolean): void }>();

const t = window.t;
const n = window.n;

const selectedProvider = ref<ProviderOption | null>(null);
const selectedList = ref<ListOption | null>(null);
const listOptions = ref<ListOption[]>([]);
const isLoadingLists = ref(false);
const listsError = ref('');
const isSending = ref(false);
const checked = ref<boolean[]>([]);

const providerOptions = computed<ProviderOption[]>(() =>
    props.providers.map((p) => ({ id: p.id, label: p.name, provider: p })),
);

const selectedCount = computed(() => checked.value.filter(Boolean).length);

const canSend = computed(
    () =>
        !isSending.value &&
        selectedProvider.value !== null &&
        selectedList.value !== null &&
        selectedCount.value > 0,
);

let listsRequest = 0;
const loadLists = async (option: ProviderOption | null) => {
    selectedList.value = null;
    listOptions.value = [];
    listsError.value = '';
    if (!option) {
        return;
    }
    listsRequest += 1;
    const request = listsRequest;
    isLoadingLists.value = true;
    try {
        const lists = await getLists(option.provider);
        if (request !== listsRequest) {
            return;
        }
        const households = new Set(lists.map((l) => l.household));
        listOptions.value = lists.map((l) => ({
            id: l.id,
            label:
                households.size > 1 && l.household
                    ? `${l.name} (${l.household})`
                    : l.name,
        }));
        if (listOptions.value.length === 1) {
            [selectedList.value] = listOptions.value;
        }
    } catch (e) {
        if (request === listsRequest) {
            listsError.value = errorMessage(e, t);
        }
    } finally {
        if (request === listsRequest) {
            isLoadingLists.value = false;
        }
    }
};

watch(selectedProvider, loadLists);

// Start fresh every time the dialog opens.
watch(
    () => props.open,
    (isOpen) => {
        if (!isOpen) {
            return;
        }
        checked.value = props.ingredients.map(() => true);
        const current = selectedProvider.value?.id;
        const keep = providerOptions.value.find((o) => o.id === current);
        if (keep) {
            loadLists(keep);
        } else {
            selectedProvider.value = providerOptions.value[0] ?? null;
        }
    },
    { immediate: true },
);

const close = () => emit('update:open', false);

const onUpdateOpen = (value: boolean) => {
    if (!value && isSending.value) {
        return;
    }
    emit('update:open', value);
};

const send = async () => {
    if (!canSend.value || !selectedProvider.value || !selectedList.value) {
        return;
    }
    const lines = props.ingredients.filter((_, idx) => checked.value[idx]);
    if (lines.length > MAX_ITEMS) {
        showError(
            t('cookbook', 'You can send at most {max} items at once.', {
                max: MAX_ITEMS,
            }),
        );
        return;
    }
    isSending.value = true;
    try {
        const result = await addItems(
            selectedProvider.value.provider,
            selectedList.value.id,
            buildItems(lines, props.recipe),
        );
        showSuccess(
            n(
                'cookbook',
                '%n item added to {list}',
                '%n items added to {list}',
                result.count,
                { list: selectedList.value.label },
            ),
        );
        emit('update:open', false);
    } catch (e) {
        showError(errorMessage(e, t));
    } finally {
        isSending.value = false;
    }
};
</script>

<script lang="ts">
export default {
    name: 'ShoppingListDialog',
};
</script>

<style scoped>
.shopping-list-dialog__content {
    display: flex;
    flex-direction: column;
    padding-bottom: 0.5rem;
    gap: 1rem;
}

.form-group :deep(.v-select) {
    width: 100%;
}

.ingredients {
    padding: 0;
    border: none;
    margin: 0;
}

.ingredients legend {
    font-weight: bold;
}

.ingredients__count {
    color: var(--color-text-maxcontrast);
    font-weight: normal;
    margin-inline-start: 0.5em;
}

.ingredients__hint {
    margin: 0.25rem 0 0.5rem;
    color: var(--color-text-maxcontrast);
}

.ingredients ul {
    max-height: 40vh;
    overflow-y: auto;
}
</style>
