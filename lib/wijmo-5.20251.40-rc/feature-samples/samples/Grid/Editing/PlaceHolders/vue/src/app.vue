<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :showPlaceholders=true :itemsSource="data" :initialized="initializeGrid">
            <wj-flex-grid-column binding="id" header="ID" :width=50 :isReadOnly=true></wj-flex-grid-column>
            <wj-flex-grid-column binding="country" header="Country" placeholder="Please input the country" :isRequired=false></wj-flex-grid-column>
            <wj-flex-grid-column binding="sales" header="Sales" format="n2" :isRequired=false></wj-flex-grid-column>
            <wj-flex-grid-column binding="expenses" header="Expenses" format="n2"></wj-flex-grid-column>
            <wj-flex-grid-column binding="overdue" header="Overdue" :width=160>
            </wj-flex-grid-column>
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