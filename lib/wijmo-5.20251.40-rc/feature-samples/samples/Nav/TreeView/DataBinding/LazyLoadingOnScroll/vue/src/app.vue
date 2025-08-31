<template>
  <div class="container-fluid">
    <wj-tree-view
      :itemsSource="data"
      displayMemberPath="header"
      childItemsPath="items"
      :autoCollapse="false"
      :lazyLoadFunction="lazyLoadFunction"
      :initialized="initTreeView"
    ></wj-tree-view>
  </div>
</template>

<script setup>
import { PartialNodeLoader } from "./LazyLoadTreeView";
import * as DataService from "./data";
import { ref } from "vue";

const data = ref(DataService.getData(3, 40));

function initTreeView(theTree) {
    // Enable partial lazy loading.
    // Nodes are loaded lazily and added to the TreeView when the 'Load More' button is clicked,
    // in increments of the specified pageSize.
    // Ensure the lazyLoadFunction is assigned to the TreeView before invoking this function.
    new PartialNodeLoader(theTree, 5, (treeView) => {
        const level = 3;
        const nodesPerLevel = 10;
        return Promise.resolve(DataService.getData(level, nodesPerLevel, treeView.itemsSource.length));
    });
}

function lazyLoadFunction(node, callback) {
    setTimeout(function () {
        var data = DataService.getData(node.level + 2, 50);
        callback(data); // return result to control
    }, 1000); // mock server delay
}
</script>

<style>
/* default trees on this sample */
.wj-treeview {
  margin-left: 20px;

  display: block;
  height: 350px;
  font-size: 120%;
  margin-bottom: 8px;
  padding: 6px;
  background: #f0f0f0;
  box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
}
body {
  margin-bottom: 24pt;
}

/* treeview load more button styles */
.wj-load-more.wj-node {
  cursor: pointer;
  color: blue;
  text-decoration: underline;
}

.wj-load-more.wj-node::before {
  display: none;
}
/* treeview load more button styles end*/
</style>