<template>
  <main class="container-fluid">
    <wj-flex-grid :itemsSource="data" :initialized="initializedGrid">
      <wj-flex-grid-column binding="id" header="ID" :width=60 :isReadOnly=true></wj-flex-grid-column>
      <wj-flex-grid-column binding="country" header="Country"></wj-flex-grid-column>
      <wj-flex-grid-column binding="product" header="Product"></wj-flex-grid-column>
      <wj-flex-grid-column binding="sales" header="Sales" aggregate="Sum"></wj-flex-grid-column>
      <wj-flex-grid-column binding="expenses" header="Expenses" aggregate="Sum"></wj-flex-grid-column>
    </wj-flex-grid>
  </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function initializedGrid(flex) {
    flex.columnFooters.rows.push(new wjcGrid.GroupRow());
    flex.bottomLeftCells.setCellData(0, 0, "Σ");
}
</script>

<style>
.wj-flexgrid {
  max-height: 250px;
  margin: 10px 0;
}

body {
  margin-bottom: 20px;
}
</style>