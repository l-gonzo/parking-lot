<template>
  <div class="container-fluid">
    <wj-tree-view :itemsSource="data" :displayMemberPath="path" :childItemsPath="items"></wj-tree-view>
  </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const path = ref("continent,country,city".split(","));
const items = ref("countries,cities".split(","));
</script>

<style>
/* default trees on this sample */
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