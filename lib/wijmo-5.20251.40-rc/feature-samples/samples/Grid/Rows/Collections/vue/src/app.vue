<template>
    <main class="container-fluid">
        <wj-flex-grid :initialized="initializeGrid" :itemsSource="grid.data">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

let url = "https://services.odata.org/Northwind/Northwind.svc";

const grid = ref({
    data: null,
});

function initializeGrid(flex) {
    grid.value.data = getData();
    flex.columnHeaders.rows.push(new wjcGrid.Row()); // add a header row
    flex.columnFooters.rows.push(new wjcGrid.Row()); // add a footer row
    flex.bottomLeftCells.setCellData(0, 0, "x"); // show some data on the first cell
}

function getData() {
    // generate some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            country: countries[i % countries.length],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid {
    height: 200px;
    margin: 10px 0;
}

body {
    margin-bottom: 20pt;
}
</style>