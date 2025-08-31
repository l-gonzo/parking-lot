<template>
  <main class="container-fluid">
    <wj-flex-grid :initialized="firstGridInitial" :itemsSource="data">
    </wj-flex-grid>
    <p>
      And this grid has no fixed columns and a custom set of
      scrollable columns:</p>
    <wj-flex-grid :initialized="secondGridInitial" :itemsSource="data">
      <wj-flex-grid-column header="Country" binding="country"></wj-flex-grid-column>
      <wj-flex-grid-column header="Sales" binding="sales"></wj-flex-grid-column>
      <wj-flex-grid-column header="Expenses" binding="expenses"></wj-flex-grid-column>
    </wj-flex-grid>
  </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function firstGridInitial(grid) {
    grid.rowHeaders.columns.push(new wjcGrid.Column()); // extra fixed column
}

function secondGridInitial(grid) {
    grid.rowHeaders.columns.splice(0, 1); // no extra columns
}
</script>

<style>
.wj-flexgrid {
  height: 150px;
  margin: 10px 0;
}

.extra-col {
  background: rgb(255, 255, 125);
}
</style>