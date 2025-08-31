<template>
    <div class="container-fluid">
        <button id="btnShow" class="btn btn-primary" v-on:click="onShowNode">
            Show 'Work Table' Node
        </button>
        <button id="btnSelect" class="btn btn-primary" v-on:click="onSelectNode">
            Select 'Work Table' Node
        </button>
        <wj-tree-view :items-source="data" display-member-path="header" child-items-path="items"
            :initialized="initTreeView"></wj-tree-view>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getData());
const theItem = ref(null);
const theNode = ref(null);
const wjTreeViewControl = ref(null);

onMounted(function () {
    theItem.value = _findItem(wjTreeViewControl.value.itemsSource, "Work Table");
    theNode.value = wjTreeViewControl.value.getNode(theItem.value);
});

function initTreeView(ctl) {
    wjTreeViewControl.value = ctl;
}

function onShowNode() {
    theNode.value.ensureVisible();
}

function onSelectNode() {
    theNode.value.select();
}

function _findItem(items, text) {
    var node = null;
    for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (item.header == text) {
            return item;
        }
        if (item.items) {
            item = _findItem(item.items, text);
            if (item) {
                return item;
            }
        }
    }
    return null; //  not found
}
</script>

<style>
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