<template>
    <main class="container-fluid">
        <wj-flex-grid id="sample-grid" :initialized="initData" :frozenRows="grid.frozenRows"
            :frozenColumns="grid.frozenColumns" :itemsSource="grid.data">
        </wj-flex-grid>
        <div>
            <button @click="freezeRows" class="btn btn-default">
                Toggle Frozen Rows
            </button>
            <button @click="freezeColumns" class="btn btn-default">
                Toggle Frozen Columns
            </button>
        </div>
    </main>
</template>

<script setup>
import { ref } from "vue";

const grid = ref({
    data: null,
    frozenRows: 2,
    frozenColumns: 1,
});

function freezeRows() {
    grid.value.frozenRows = grid.value.frozenRows > 0 ? 0 : 2;
}

function freezeColumns() {
    grid.value.frozenColumns = grid.value.frozenColumns > 0 ? 0 : 1;
}

function initData() {
    grid.value.data = getData();
}

function getData() {
    // generate some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            num1: Math.random() * 5000,
            num2: Math.random() * 5000,
            num3: Math.random() * 5000,
            num4: Math.random() * 5000,
            num5: Math.random() * 5000,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    max-width: 800px;
    margin: 10px 0;
}

body {
    margin-bottom: 20px;
}

/* style frozen cells */
#sample-grid .wj-cell.wj-frozen:not(.wj-header):not(.wj-group):not(.wj-state-selected):not(.wj-state-multi-selected),
#sample-grid .wj-cell.wj-frozen.wj-alt:not(.wj-header):not(.wj-group):not(.wj-state-selected):not(.wj-state-multi-selected) {
    background: rgb(255, 255, 125);
}
</style>