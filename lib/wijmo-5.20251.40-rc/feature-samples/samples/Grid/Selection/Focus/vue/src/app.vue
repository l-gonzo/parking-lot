<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :alternatingRowStep="0" :itemsSource="data">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { ref } from "vue";

const data = ref(_getData());

function _getData() {
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            country: countries[i],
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
    margin: 10px;
}

body {
    margin-bottom: 12px;
}

/* de-emphasize selected cells when the grid doesn't contain the focus */
.wj-flexgrid:not(.wj-state-focused) .wj-cell.wj-state-selected,
.wj-flexgrid:not(.wj-state-focused) .wj-cell.wj-state-multi-selected {
    background: #ddd;
    color: black;
}

.wj-flexgrid.wj-state-focused .wj-cell.wj-state-selected {
    border: 2px solid orange;
    transition: all 100ms;
}
</style>