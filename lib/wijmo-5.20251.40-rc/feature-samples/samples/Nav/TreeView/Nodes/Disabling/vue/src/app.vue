<template>
  <div class="container-fluid">
    <button id="btnDisableNode" class="btn btn-default" @click="onDisableNodeClick()">Disable Selected Node</button>
    <button id="btnEnableAllNodes" class="btn btn-default" @click="onEnableAllNodes()">Enable All Nodes</button>
    <wj-tree-view :itemsSource="data" :displayMemberPath="'header'" :childItemsPath="'items'"
      :initialized="initialized"></wj-tree-view>
  </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const control = ref(null);

function onDisableNodeClick() {
    var nd = control.value.selectedNode;
    if (nd) {
        nd.isDisabled = true;
    }
}

function onEnableAllNodes() {
    for (var nd = control.value.getFirstNode(); nd; nd = nd.next()) {
        nd.isDisabled = false;
    }
}

function initialized(controlref) {
    control.value = controlref;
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