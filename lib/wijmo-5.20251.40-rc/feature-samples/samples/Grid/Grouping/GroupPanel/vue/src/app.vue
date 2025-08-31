<template>
    <main class="container-fluid">
        <wj-group-panel style="display: block;" :grid="flex" :placeholder="'Drag columns here to create groups'">
        </wj-group-panel>
        <wj-flex-grid :itemsSource="data" :initialized="initialized">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcCore from "@mescius/wijmo";
import * as wjcGridFilter from "@mescius/wijmo.grid.filter";
import { ref } from "vue";

const data = ref(getData());
const flex = ref(null);

function initialized(flexref) {
    flex.value = flexref;
}

function getData() {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        products = "Phones,Computers,Cameras,Stereos".split(","),
        data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            product: products[i % products.length],
            downloads: Math.round(100 + Math.random() * 10000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }

    return data;
}
</script>

<style>
.wj-flexgrid {
    max-height: 200px;
    margin-bottom: 12px;
}

body {
    margin-bottom: 24px;
}
</style>