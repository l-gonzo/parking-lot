<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-6">
                <wj-tree-view :itemsSource="data" displayMemberPath="header" childItemsPath="items"
                    :initialized="initialized">
                </wj-tree-view>
            </div>
            <div class="col-xs-6">
                <button class="btn btn-default" @click="onItemDataClick">Refresh with given item data</button>
                <br>
                <button class="btn btn-default" @click="onItemSourceClick">Refresh with changed itemsSource</button>
                <br>
                <button class="btn btn-default" @click="onReloadClick">Re-load the TreeView</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
var control = null;

function initialized(sender) {
    control = sender;
    control.selectedItem = control.itemsSource[0];
}

function onItemDataClick() {
    control.selectedNode.refresh({
        header: "given itemData " + Date.now(),
        items: [{ header: "first child" }, { header: "second child" }],
    });
}

function onItemSourceClick() {
    let node = control.selectedNode,
        arr = node.itemsSource;
    //
    arr[node.index] = {
        header: "updated itemData " + Date.now(),
        items: [{ header: "first child" }, { header: "second child" }],
    };
    //
    node.refresh();
}

function onReloadClick() {
    control.loadTree(true);
    control.selectedItem = control.itemsSource[0];
}
</script>

<style>
.container-fluid .wj-treeview {
    font-size: 120%;
    margin-top: 8px;
    margin-bottom: 8px;
    padding: 6px;
    background: #f0f0f0;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
}

body {
    margin-bottom: 24pt;
}
</style>