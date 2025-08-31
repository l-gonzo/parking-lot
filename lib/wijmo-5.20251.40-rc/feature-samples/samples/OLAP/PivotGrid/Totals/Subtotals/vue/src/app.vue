<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-5">
                <wj-pivot-panel :items-source="ng"></wj-pivot-panel>
            </div>
            <div class="col-sm-7">
                <wj-pivot-grid :items-source="ng" :initialized="initializePivotGrid"></wj-pivot-grid>
            </div>
        </div>
        <p>
            You can configure the <b>PivotEngine</b> to show the row totals
            using the <b>showRowTotals</b> property:
        </p>
        <label>
            showRowTotals:
            <input id="showRowTotals" type="checkbox" v-on:click="onShowRowTotalsClick">
        </label>
        <p>
            You can configure the <b>PivotGrid</b> to show column totals
            using the <b>showColumnTotals</b> property:
        </p>
        <label>
            showColumnTotals:
            <input id="showColumnTotals" type="checkbox" checked v-on:click="onShowColumnTotalsClick">
        </label>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const ng = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(1000), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer", "Type"], // by buyer and Type
        showRowTotals: "None",
        showColumnTotals: "Subtotals",
    }),
);
const pivotGrid = ref(null);

onMounted(function () {
    ng.value.fields.getField("Amount").format = "c0";
    ng.value.fields.getField("Date").format = "yyyy";
});

function initializePivotGrid(pivotGridref) {
    pivotGrid.value = pivotGridref;
}

function onShowRowTotalsClick(e) {
    pivotGrid.value.engine.showRowTotals = e.target.checked ? wjcOlap.ShowTotals.Subtotals : wjcOlap.ShowTotals.None;
}

function onShowColumnTotalsClick(e) {
    pivotGrid.value.engine.showColumnTotals = e.target.checked ? wjcOlap.ShowTotals.Subtotals : wjcOlap.ShowTotals.None;
}
</script>

<style>
.wj-pivotgrid {
    max-height: 400px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

.container>label {
    margin: 0 0 2em 2em;
}

body {
    margin-bottom: 24pt;
}
</style>