<template>
    <main class="container-fluid">
        <label>
            newRowAtTop
            <input v-model="grid.newRowAtTop" @change="onValueChanged" type="checkbox">
        </label>
        <wj-flex-grid :initialized="initData" :allowAddNew="true" :allowDelete="true" :itemsSource="grid.data"
            :newRowAtTop="grid.newRowAtTop">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { ref } from "vue";

const grid = ref({
    data: null,
    newRowAtTop: false,
    instance: null,
});

function getData(s, e) {
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}

function initData(gridref) {
    grid.value.instance = gridref;
    grid.value.data = getData();
}

function onValueChanged() {
    grid.value.instance.newRowAtTop = grid.value.newRowAtTop;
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