<template>
  <main class="container-fluid">
    <wj-group-panel style="display: block;" :grid="flex" placeholder="Drag columns here to create groups">
    </wj-group-panel>
    <wj-flex-grid :itemsSource="data" :groupSummaryPosition="groupSummaryPosition" :initialized="initializedGrid">
      <wj-flex-grid-column binding="id" header="ID" :width=60 :isReadOnly=true></wj-flex-grid-column>
      <wj-flex-grid-column binding="country" header="Country"></wj-flex-grid-column>
      <wj-flex-grid-column binding="product" header="Product"></wj-flex-grid-column>
      <wj-flex-grid-column binding="sales" header="Sales" aggregate="Sum"></wj-flex-grid-column>
      <wj-flex-grid-column binding="expenses" header="Expenses" aggregate="Sum"></wj-flex-grid-column>
    </wj-flex-grid>
    <label>
      Group Summary Position
      <wj-combo-box :itemsSource="groupSummaryPositionOptions" :selectedIndexChanged="groupSummaryPositionChanged" />
    </label>
  </main>
</template>

<script setup>
import { GroupSummaryPosition } from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const flex = ref(null);
const groupSummaryPositionOptions = ref("Top,Bottom,Auto".split(","));
const groupSummaryPosition = ref(GroupSummaryPosition.Top);

function initializedGrid(ctl) {
    flex.value = ctl;
}

function groupSummaryPositionChanged(s) {
    groupSummaryPosition.value = s.selectedIndex;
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