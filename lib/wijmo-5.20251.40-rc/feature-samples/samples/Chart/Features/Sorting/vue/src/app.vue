<template>
    <div class="container-fluid">
        <div class="form-group">
            <p>
                Sort by:
                <button id="btnNone" class="btn btn-default" v-on:click="sortOnClick(null)">None</button>
                <button id="btnCountry" class="btn btn-default" v-on:click="sortOnClick('country')">Country</button>
                <button id="btnSales" class="btn btn-default" v-on:click="sortOnClick('sales')">Sales</button>
                <button id="btnExpenses" class="btn btn-default" v-on:click="sortOnClick('expenses')">Expenses</button>
                <button id="btnDownloads" class="btn btn-default"
                    v-on:click="sortOnClick('downloads')">Downloads</button>
            </p>
            <wj-flex-chart :itemsSource="data" bindingX="country" :initialized="initializeChart">
                <wj-flex-chart-series binding="sales" name="Sales"></wj-flex-chart-series>
                <wj-flex-chart-series binding="expenses" name="Expenses"></wj-flex-chart-series>
                <wj-flex-chart-series binding="downloads" name="Downloads"></wj-flex-chart-series>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import * as wjCore from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(getData());
const theChart = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
}

function sortOnClick(prop) {
    let sd = theChart.value.collectionView.sortDescriptions;
    //
    sd.clear();
    sd.push(new wjCore.SortDescription(prop, true));
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>