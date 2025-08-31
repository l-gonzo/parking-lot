<template>
    <div class="container-fluid">
        <wj-tree-view :itemsSource="data" displayMemberPath="header" childItemsPath="items" :isContentHtml=true
            :allowDragging=true :expandOnClick=false :autoCollapse=false :lazyLoadFunction="lazyLoadFunction"
            :isCollapsedChanging="onIsCollapsedChanging">
        </wj-tree-view>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function lazyLoadFunction(node, callback) {
    setTimeout(function () {
        let result = $_getLazyData();
        callback(result);
    }, 1000);
}

function onIsCollapsedChanging(s, e) {
    let node = e.node,
        tree = node.treeView;
    //
    if (!node.isCollapsed && node.dataItem.reload) {
        // remove previous lazy-loaded items from data source
        node.dataItem.items = [];
        //
        // re-bind the tree to remove the old nodes
        tree.loadTree();
    }
}

function $_getLazyData() {
    let creationTime = wjCore.Globalize.format(new Date(), "hh:mm:ss");
    let emptyArray = [];

    return [
        { header: "Empty Node at: " + creationTime },
        {
            header: "Node with child nodes at: " + creationTime,
            items: [{ header: "hello" }, { header: "world" }],
        },
        {
            header: "Lazy node <i>(reload when opening)</i>",
            items: emptyArray,
            reload: true,
        },
    ];
}
</script>

<style>
.container-fluid .wj-treeview {
    background-color: rgba(0, 0, 0, 0.1);
    padding: 12px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
    height: 400px;
}
</style>