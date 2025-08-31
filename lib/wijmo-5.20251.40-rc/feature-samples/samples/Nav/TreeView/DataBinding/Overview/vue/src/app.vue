<template>
    <div class="container-fluid">
        <wj-tree-view :items-source="data" display-member-path="header" child-items-path="items"
            :item-clicked="onItemClicked" :selected-item-changed="onSelectedItemChanged">
        </wj-tree-view>
        <div id="selection" v-html="selectionMsg"></div>
        <div id="click" v-html="clickMsg"></div>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const selectionMsg = ref(null);
const clickMsg = ref(null);

function onSelectedItemChanged(s, e) {
    clickMsg.value = wjCore.format("You selected item <b>{header}</b>.", s.selectedItem);
}

function onItemClicked(s, e) {
    selectionMsg.value = wjCore.format("You clicked item <b>{header}</b>.", s.selectedItem);
}
</script>

<style>
/* default trees on this sample */
.container-fluid .wj-treeview {
    display: block;
    font-size: 120%;
    margin-bottom: 8px;
    padding: 6px;
    background: #f0f0f0;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
}

body {
    margin-bottom: 24pt;
}
</style>