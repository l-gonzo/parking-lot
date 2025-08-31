<template>
    <div class="container-fluid">
        <div class="form-check">
            <label for="showGroups" class="form-check-label">Show Groups</label>
            <input id="showGroups" class="form-check-input" type="checkbox" v-model="showGroups">
        </div>

        <div class="row">
            <div class="col-xs-6">
                <h4>
                    ComboBox:
                </h4>
                <wj-combo-box :items-source="view" :show-groups="showGroups"></wj-combo-box>
            </div>
            <div class="col-xs-6">
                <h4>
                    ListBox:
                </h4>
                <wj-list-box :items-source="view" :show-groups="showGroups"></wj-list-box>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { ref, computed } from "vue";

const showGroups = ref(true);

const view = computed(() => {
    // Create GroupDescription to group by initial
    const gdInitial = new wijmo.GroupDescription();
    gdInitial.groupNameFromItem = item => item[0];

    // Get grouped CollectionView
    return new wijmo.CollectionView(getData(), {
        sortDescriptions: [''],
        groupDescriptions: [gdInitial],
        currentItem: null
    });
});
</script>

<style>
.container-fluid .wj-listbox {
    height: 200px;
    display: block;
}

.container-fluid .wj-listbox .wj-listbox-item {
    line-height: 2em;
}

.container-fluid .wj-listbox .wj-listbox-item.wj-header {
    opacity: 1;
    position: sticky;
    top: 0;
    font-size: 125%;
}

label {
    margin-right: 3px;
}

body {
    margin-bottom: 40pt;
}
</style>