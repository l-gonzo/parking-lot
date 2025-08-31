<template>
    <div class="container-fluid">
        <wj-tree-view :items-source="data" display-member-path="header" child-items-path="items" :show-checkboxes=true
            checked-member-path="checked" :format-item="onFormatItem"></wj-tree-view>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function onFormatItem(s, e) {
    if (e.dataItem.newItem) {
        let img = wjCore.createElement('<img class="new-icon" src="resources/new.png">');
        e.element.appendChild(img);
    }
}
</script>

<style>
.new-icon {
    margin-left: 12px;
    transform: rotate(-30deg);
}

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