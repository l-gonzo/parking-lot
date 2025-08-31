<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="initializeGrid">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { ref } from "vue";

const data = ref(null);

function initializeGrid() {
    data.value = _getData();
}

function _getData() {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            overdue: i % 4 == 0,
        });
    }

    return data;
}
</script>

<style>
.wj-flexgrid {
    max-height: 220px;
    margin: 10px;
}

.wj-cell.wj-group {
    border: none;
}

.wj-cell.wj-group:not(.wj-state-selected):not(.wj-state-multi-selected) {
    background-color: white;
}

body {
    margin-bottom: 24px;
}
</style>