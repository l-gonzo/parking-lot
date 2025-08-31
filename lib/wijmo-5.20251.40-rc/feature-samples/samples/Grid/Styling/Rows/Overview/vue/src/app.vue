<template>
  <main class="container-fluid">
    <label>
      alternatingRowStep
      <input type="checkbox" v-on:click="onAlternatingRowStepClick">
    </label>
    <wj-flex-grid :items-source="data" :alternating-row-step="0" :initialized="initialGrid" :loaded-rows="onloadedRows">
      <wj-flex-grid-column binding="id" header="ID" :width="50"></wj-flex-grid-column>
      <wj-flex-grid-column binding="country" header="Country"></wj-flex-grid-column>
      <wj-flex-grid-column binding="product" header="Product"></wj-flex-grid-column>
      <wj-flex-grid-column binding="sales" header="Sales" format="c0"></wj-flex-grid-column>
      <wj-flex-grid-column binding="expenses" header="Expenses" format="c0"></wj-flex-grid-column>
    </wj-flex-grid>
  </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const grid = ref(null);

function initialGrid(gridref) {
    grid.value = gridref;
}

function onloadedRows(grid) {
    for (let i = 0; i < grid.rows.length; i++) {
        let row = grid.rows[i];
        let item = row.dataItem;
        if (item.sales > 6000) {
            row.cssClass = "high-value";
        } else if (item.sales < 1000) {
            row.cssClass = "low-value";
        }
    }
}

function onAlternatingRowStepClick(e) {
    grid.value.alternatingRowStep = e.target.checked ? 1 : 0;
}
</script>

<style>
.wj-flexgrid {
  max-height: 250px;
  margin: 10px 0;
}

.wj-cell.high-value {
  font-weight: bold;
  color: green;
}

.wj-cell.low-value {
  font-style: italic;
  color: #EE0000;
}

body {
  margin-bottom: 20px;
}
</style>