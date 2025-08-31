<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-xs-4">
        <wj-tree-view :itemsSource="data" :displayMemberPath="'header'" :childItemsPath="'items'"
          :selected-item-changed="onSelectedItemChanged" :initialized="initialized"></wj-tree-view>
      </div>
      <div class="col-xs-8">
        <button id="btnRemove" class="btn btn-default" @click="onRemoveClick()">Remove Selected Node</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const msg = ref("Ready");
const control = ref(null);

function initialized(controlref) {
    control.value = controlref;
    control.value.selectedItem = control.value.itemsSource[0];
}

function onSelectedItemChanged() {
    var btn = document.getElementById("btnRemove");
    wjCore.setAttribute(btn, "disabled", control.value.selectedItem ? null : "disabled");
}

function onRemoveClick() {
    var ctl = control.value;
    if (ctl.selectedItem) {
        //
        // find the array that contains the item to be removed
        var parent = ctl.selectedNode.parentNode;
        var arr = parent ? parent.dataItem[ctl.childItemsPath] : ctl.itemsSource;
        //
        // remove the item from the parent collection
        var index = arr.indexOf(ctl.selectedItem);
        arr.splice(index, 1);
        //
        // refresh the tree
        ctl.loadTree();
    }
}
</script>

<style>
.container-fluid .wj-treeview {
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
</style>