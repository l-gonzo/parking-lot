<template>
    <main class="container-fluid">
        <div class="input-group">
            <div class="input-group-addon">
                <span class="glyphicon glyphicon-search"></span>
            </div>
            <input @input="filter($event)" class="form-control" placeholder="Country Filter">
        </div>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="initialized"></wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcCore from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(getData());
const flex = ref(null);

function filter(e) {
    let filter = e.target.value.toLowerCase();
    flex.value.collectionView.filter = (item) => {
        return filter.length == 0 || item.country.toLowerCase().indexOf(filter) > -1;
    };
}

function getData() {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}

function initialized(flexref) {
    flex.value = flexref;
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