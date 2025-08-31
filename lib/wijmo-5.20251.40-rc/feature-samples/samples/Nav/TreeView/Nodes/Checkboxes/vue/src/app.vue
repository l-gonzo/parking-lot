<template>
    <div class="container-fluid">
        <wj-tree-view :itemsSource="data" displayMemberPath="header" childItemsPath="items" :showCheckboxes=true
            :checkedItemsChanged="onCheckedItemsChanged" :initialized="initTreeView"></wj-tree-view>

        <button id="btnCheckAll" class="btn btn-default" @click="onCheckAllClick">
            Check All
        </button>
        <button id="btnUncheckAll" class="btn btn-default" @click="onUncheckAllClick">
            Uncheck All
        </button>
        &nbsp;&nbsp;&nbsp;&nbsp;
        <button id="btnSaveState" class="btn btn-default" @click="onSaveStateClick">
            Save State
        </button>
        <button id="btnRestoreState" class="btn btn-default" @click="onRestoreStateClick">
            Restore State
        </button>
        <div id="tvChkStatus" v-html="tvChkStatus"></div>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const tvChkStatus = ref(null);
const checkedItems = ref([]);
var wjTreeViewControl = null;

function initTreeView(ctl) {
    wjTreeViewControl = ctl;
}

function onCheckedItemsChanged() {
    let items = wjTreeViewControl.checkedItems,
        msg = "";

    if (items.length) {
        msg = "<p><b>Checked Items:</b></p><ol>\r\n";
        for (let i = 0; i < items.length; i++) {
            msg += "<li>" + items[i].header + "</li>\r\n";
        }
        msg += "</ol>";
    }

    tvChkStatus.value = msg;
}

function onCheckAllClick() {
    wjTreeViewControl.checkAllItems(true);
}

function onUncheckAllClick() {
    wjTreeViewControl.checkAllItems(false);
}

function onSaveStateClick() {
    checkedItems.value = wjTreeViewControl.checkedItems || [];
}

function onRestoreStateClick() {
    wjTreeViewControl.checkedItems = checkedItems.value;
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