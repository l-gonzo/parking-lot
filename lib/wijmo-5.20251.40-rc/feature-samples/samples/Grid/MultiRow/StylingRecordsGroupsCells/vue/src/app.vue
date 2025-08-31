<template>
  <div class="container-fluid">
    <wj-multi-row class="multirow-css" :itemsSource="orders" :layoutDefinition="layoutDefinition"></wj-multi-row>
  </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

let data = getData();

const orders = ref(data.orders);
const layoutDefinition = ref(data.ldThreeLines);
</script>

<style>
.wj-multirow {
  height: 400px;
  margin: 6px 0;
}

/* custom styling for a MultiRow */
.multirow-css .wj-row .wj-cell.wj-record-end:not(.wj-header) {
  border-bottom: 1px solid #000;
  /* thin black lines between records */
}

.multirow-css .wj-row .wj-cell.wj-group-end {
  border-right: 2px solid #00b68c;
  /* thick green lines between groups */
}

.multirow-css .wj-cells .wj-row .wj-cell.id {
  color: #c0c0c0;
}

.multirow-css .wj-cells .wj-row .wj-cell.amount {
  color: #014701;
  font-weight: bold;
}

.multirow-css .wj-cells .wj-row .wj-cell.email {
  color: #0010c0;
  text-decoration: underline;
}
</style>