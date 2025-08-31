<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data">
            <wj-flex-grid-filter :initialized="initialized"></wj-flex-grid-filter>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcCore from "@mescius/wijmo";
import * as wjcGridFilter from "@mescius/wijmo.grid.filter";
import { ref, onMounted } from "vue";

const data = ref(getData());
const filter = ref(null);

onMounted(function () {
    let filterRating = filter.value.getColumnFilter("rating");
    filterRating.valueFilter.uniqueValues = [0, 1, 2, 3, 4, 5];
    // limit number of values shown in sales filter
    let filterSales = filter.value.getColumnFilter("sales");
    filterSales.valueFilter.maxValues = 20;
    // filter expenses only by condition
    let filterExpenses = filter.value.getColumnFilter("expenses");
    filterExpenses.filterType = wjcGridFilter.FilterType.Condition;
});

function getData() {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            rating: Math.round(Math.random() * 5),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}

function initialized(filterref) {
    filter.value = filterref;
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin: 10px 0;
}

body {
    margin-bottom: 20px;
}
</style>