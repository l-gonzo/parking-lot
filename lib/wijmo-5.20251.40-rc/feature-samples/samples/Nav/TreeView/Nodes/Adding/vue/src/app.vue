<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-xs-5">
        <wj-tree-view :itemsSource="data" :displayMemberPath="'header'" :childItemsPath="'items'"
          :initialized="initialized"></wj-tree-view>
      </div>
      <div class="col-xs-7">
        <p>
          New Node Content:
          <input class="form-control" id="theInput" value="My New Node">
        </p>
        <p>
          Add Node:
          <button id="btnFirst" class="btn btn-default" @click="onFirstClick()">First Child</button>
          <button id="btnLast" class="btn btn-default" @click="onLastClick()">Last Child</button>
        </p>
        <p>
          <button id="btnNoSel" class="btn btn-default" @click="onNoSelClick()">Remove Selection</button>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const control = ref(null);

function onFirstClick() {
    var ctrl = control.value;
    var newItem = { header: document.getElementById("theInput").value },
        node = ctrl.selectedNode;
    if (node) {
        ctrl.selectedNode = node.addChildNode(0, newItem);
    } else {
        ctrl.selectedNode = ctrl.addChildNode(0, newItem);
    }
}

function onLastClick() {
    var ctrl = control.value;
    var newItem = { header: document.getElementById("theInput").value },
        node = ctrl.selectedNode;
    if (node) {
        var index = node.nodes ? node.nodes.length : 0;
        ctrl.selectedNode = node.addChildNode(index, newItem);
    } else {
        var index = ctrl.nodes ? ctrl.nodes.length : 0;
        ctrl.selectedNode = ctrl.addChildNode(index, newItem);
    }
}

function onNoSelClick() {
    control.value.selectedNode = null;
}

function initialized(controlref) {
    control.value = controlref;
    control.value.selectedItem = control.value.itemsSource[0];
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

#theInput {
  font-weight: normal;
  display: inline-block;
  width: 12em;
}
</style>