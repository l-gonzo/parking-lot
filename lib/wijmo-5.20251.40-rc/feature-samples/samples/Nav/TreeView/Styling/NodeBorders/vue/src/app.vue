<template>
    <div class="container-fluid">
        <div>
            <label>
                Bottom Border
                <input id="customCSS" type="checkbox" checked="true" v-on:click="onCustomCSSClick($event)">
            </label>
        </div>
        <wj-tree-view class="custom-tree" :items-source="data" display-member-path="header" child-items-path="items" :initialized="initTreeView"></wj-tree-view>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const wjTreeViewControl = ref(null);

function initTreeView(ctl) {
    wjTreeViewControl.value = ctl;
}

function onCustomCSSClick(e) {
    wjCore.toggleClass(wjTreeViewControl.value.hostElement, "custom-tree", e.target.checked);
}
</script>

<style>
    .custom-tree.wj-treeview .wj-node {
        position: relative;
    }

    .custom-tree.wj-treeview .wj-node::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: -100px;
        right: -100px;
        border-bottom: 1px solid #a0a0a0;
    }
    
    .container-fluid .wj-treeview {
        width: 300px;
        height: 350px;
        font-size: 120%;
        margin-top: 8px;
        margin-bottom: 8px;
        padding: 6px;
        background: #f0f0f0;
        box-shadow: 0 3px 6px rgba(0,0,0,0.16), 0 3px 6px rgba(0,0,0,0.23);
    }

    body {
        margin-bottom: 24pt;
    }
</style>