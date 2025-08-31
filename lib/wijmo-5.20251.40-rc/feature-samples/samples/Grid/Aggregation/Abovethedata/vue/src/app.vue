<template>
  <main class="container-fluid">
    <!-- the grid -->
    <wj-flex-grid id="sample-grid" :frozenRows=1 :itemsSource="data">
      <wj-flex-grid-column binding="id" header="ID" :width=60 :isReadOnly=true></wj-flex-grid-column>
      <wj-flex-grid-column binding="country" header="Country"></wj-flex-grid-column>
      <wj-flex-grid-column binding="product" header="Product"></wj-flex-grid-column>
      <wj-flex-grid-column binding="sales" header="Sales" aggregate="Sum"></wj-flex-grid-column>
      <wj-flex-grid-column binding="expenses" header="Expenses" aggregate="Sum"></wj-flex-grid-column>
    </wj-flex-grid>
  </main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(
    new wjcCore.CollectionView(getData(), {
        groupDescriptions: [
            new wjcCore.PropertyGroupDescription("Grand Totals", () => {
                return "";
            }),
        ],
    }),
);
</script>

<style>
.wj-flexgrid {
  max-height: 250px;
  margin: 10px 0;
}

#sample-grid .wj-cell.wj-frozen-row {
  border-bottom: none;
}

body {
  margin-bottom: 20px;
}
</style>