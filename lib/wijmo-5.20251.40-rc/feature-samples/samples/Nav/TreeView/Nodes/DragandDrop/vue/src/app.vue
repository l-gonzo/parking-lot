<template>
    <div class="container-fluid">
        <label>
            <input id="allowDragging" type="checkbox" checked="checked" @click="onAllowDraggingClick">
            allow dragging
        </label>
        <br>
        <label>
            <input id="allowMultiNodeDragging" type="checkbox" @click="onAllowMultiNodeDraggingClick">
            allow multi-node dragging
        </label>
        <br>
        <label>
            <input id="allowDraggingParentNodes" type="checkbox" checked="checked">
            allow dragging parent nodes
        </label>
        <br>
        <label>
            <input id="allowDroppingIntoEmpty" type="checkbox" checked="checked">
            allow dropping into empty nodes
        </label>

        <wj-tree-view :itemsSource="data" displayMemberPath="header" childItemsPath="items" imageMemberPath="img"
            :showCheckboxes="true" :allowDragging="true" :allowMultiSelect="false" :drag-start="onDragStart" :drag-over="onDragOver"
            :initialized="initialized">
        </wj-tree-view>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import * as WjNav from "@mescius/wijmo.nav";
import { ref } from "vue";

const data = ref(getData());
const control = ref(null);

function onDragStart(s, e) {
    if (e && e.node && e.node.hasChildren) {
        if (!document.getElementById("allowDraggingParentNodes").checked) {
            e.cancel = true; // prevent dragging parent nodes
        } else {
            e.node.isCollapsed = true; // collapse parent nodes when dragging
        }
    }
}

function onDragOver(s, e) {
    if (!document.getElementById("allowDroppingIntoEmpty").checked && !e.dropTarget.hasChildren && e.position == WjNav.DropPosition.Into) {
        e.position = WjNav.DropPosition.Before;
    }
}

function onAllowDraggingClick(e) {
    control.value.allowDragging = e.target.checked;
}

function onAllowMultiNodeDraggingClick(e) {
    control.value.allowMultiSelect = e.target.checked;
}

function initialized(s) {
    control.value = s;
}
</script>

<style>
.container-fluid .wj-treeview {
    display: block;
    height: 350px;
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