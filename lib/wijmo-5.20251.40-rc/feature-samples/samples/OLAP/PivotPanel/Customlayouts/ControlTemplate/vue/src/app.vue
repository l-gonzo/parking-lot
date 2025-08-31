<template>
  <div class="container-fluid">
    <div class="row">
      <div class="col-sm-6">
        <p>
          Here is the PivotPanel:
        </p>
        <wj-pivot-panel id="sample-panel" :items-source="ngPanel"></wj-pivot-panel>
      </div>
      <div class="col-sm-6">
        <p>
          And here is the output view:
        </p>
        <wj-pivot-grid :items-source="ngPanel"></wj-pivot-grid>
      </div>
    </div>

    <div class="panel panel-warning">
      <div class="panel-heading">
        IE11 support for CSS Grid layouts is outdated and will
        not be updated, but you can use
        <a href="https://autoprefixer.github.io/">AutoPrefixer</a>
        to add the IE11 support to your CSS automatically.
      </div>
    </div>
  </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const ngPanel = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer", "Type"], // summarize amounts
    }),
);

onMounted(function () {
    ngPanel.value.fields.getField("Amount").format = "c0";
});
</script>

<style>
#sample-panel {
  min-height: 0;
  max-width: 600px;
  margin: 12px auto;
  display: block;
  background: #eee;
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

#sample-panel .wj-flexgrid {
  min-height: 4em;
  background: inherit;
}

.wj-pivotpanel .root {
  display: -ms-grid;
  display: grid;
  -ms-grid-columns: (50%)[2];
  grid-template-columns: repeat(2, 50%);
}

.wj-pivotpanel .field-list-label {
  -ms-grid-column: 1;
  -ms-grid-column-span: 2;
  grid-column: 1/span 2;
  -ms-grid-row: 1;
  grid-row: 1;
}

.wj-pivotpanel .field-list {
  -ms-grid-column: 1;
  -ms-grid-column-span: 2;
  grid-column: 1/span 2;
  -ms-grid-row: 2;
  grid-row: 2;
}

.wj-pivotpanel .drag-areas-label {
  -ms-grid-column: 1;
  -ms-grid-column-span: 2;
  grid-column: 1/span 2;
  -ms-grid-row: 3;
  grid-row: 3;
}

.wj-pivotpanel .filter-list {
  -ms-grid-column: 1;
  grid-column: 1;
  -ms-grid-row: 4;
  grid-row: 4;
}

.wj-pivotpanel .column-list {
  -ms-grid-column: 2;
  grid-column: 2;
  -ms-grid-row: 4;
  grid-row: 4;
}

.wj-pivotpanel .row-list {
  -ms-grid-column: 1;
  grid-column: 1;
  -ms-grid-row: 5;
  grid-row: 5;
}

.wj-pivotpanel .values-list {
  -ms-grid-column: 2;
  grid-column: 2;
  -ms-grid-row: 5;
  grid-row: 5;
}

.wj-pivotpanel .progress-bar {
  -ms-grid-column: 1;
  -ms-grid-column-span: 2;
  grid-column: 1/span 2;
  -ms-grid-row: 6;
  grid-row: 6;
  width: 0px;
  height: 3px;
}

.wj-pivotpanel .control-area {
  -ms-grid-column: 1;
  -ms-grid-column-span: 2;
  grid-column: 1/span 2;
  -ms-grid-row: 6;
  grid-row: 6;
  display: -ms-grid;
  display: grid;
  -webkit-box-align: end;
  -ms-flex-align: end;
  align-items: end;
  -ms-grid-columns: 1fr auto;
  grid-template-columns: 1fr auto;
}

.wj-pivotpanel .control-area button {
  -ms-grid-column: 2;
  grid-column: 2;
  align-self: end;
  -ms-grid-column-align: end;
}

.wj-pivotpanel .pad {
  padding: 6px;
}

.wj-pivotpanel .bdr-left {
  border-left: 1px solid rgba(0, 0, 0, .2);
}

.wj-pivotpanel .bdr-top {
  border-top: 1px solid rgba(0, 0, 0, .2);
}


body {
  margin-bottom: 24pt;
}
</style>