<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid showSelectedHeaders="All" :showMarquee=true :deferResizing=true :initialized="initializeGrid"
            :itemsSource="data">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(null);

function initializeGrid(ctl) {
    data.value = _getData();
}

function _getData() {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.random() * 100000,
            expenses: Math.random() * 50000,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid .wj-cell {
    transition: background .4s;
}

.wj-flexgrid .wj-marquee,
.wj-flexgrid .wj-header {
    transition: all .4s;
}

.wj-flexgrid {
    max-height: 250px;
    margin-bottom: 24px;
}
</style>