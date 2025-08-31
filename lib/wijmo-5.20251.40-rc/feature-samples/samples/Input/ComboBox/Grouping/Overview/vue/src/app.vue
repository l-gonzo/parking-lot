<template>
    <main class="container-fluid">
        <label>
            Show Groups
            <input id="showGroups" type="checkbox" v-model="showGroups">
        </label>
        <label>
            Format Group Headers
            <input id="formatItem" type="checkbox" v-model="formatGroupHeaders" @change="onFormatItemChanged">
        </label>
        <label>
            Show Checkboxes
            <input id="checkBoxes" type="checkbox" v-model="showCheckboxes">
        </label>

        <div class="row">
            <div class="col-xs-6">
                <h4>
                    ComboBox
                </h4>
                <wj-combo-box :showGroups="showGroups" :formatItem="formatGroupHeader" displayMemberPath="city"
                    :itemsSource="data" :initialized="initCombo">
                </wj-combo-box>
            </div>
            <div class="col-xs-6">
                <h4>
                    ListBox
                </h4>
                <wj-list-box :showGroups="showGroups" :formatItem="formatGroupHeader"
                    :checkedMemberPath="showCheckboxes ? 'checked' : ''" displayMemberPath="city" :itemsSource="data"
                    :initialized="initList">
                </wj-list-box>
            </div>
        </div>
    </main>
</template>

<script setup>
import { getData, getCountryCode } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getData());
const showGroups = ref(true);
const showCheckboxes = ref(false);
const formatGroupHeaders = ref(true);
const theCombo = ref(null);
const theList = ref(null);

onMounted(function () {
    // To make the formatItem event work
    theCombo.value.invalidate();
    theList.value.invalidate();
});

function initCombo(combo) {
    theCombo.value = combo;
}

function initList(list) {
    theList.value = list;
}

function formatGroupHeader(sender, e) {
    if (formatGroupHeaders.value && e.index < 0 && e.data instanceof wijmo.CollectionViewGroup) {
        let group = e.data,
            code = getCountryCode(group.name);
        //
        if (code) {
            e.item.innerHTML = `<span class="flag-icon flag-icon-${code}"></span> ${group.name}`;
        }
    }
}

function onFormatItemChanged() {
    data.value.refresh();
}
</script>

<style>
@import 'https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.1.0/css/flag-icon.css';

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
}

label {
    margin: 0 24px;
}

body {
    margin-bottom: 40px;
}
</style>