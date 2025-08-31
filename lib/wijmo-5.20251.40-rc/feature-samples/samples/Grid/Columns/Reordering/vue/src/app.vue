<template>
	<main class="container-fluid">
		<wj-flex-grid :itemsSource="data">
			<wj-flex-grid-column header="ID" binding="id" :allowDragging=false />
			<wj-flex-grid-column header="Country" binding="country" />
			<wj-flex-grid-column header="Downloads" binding="downloads" />
			<wj-flex-grid-column header="Sales" binding="sales" />
			<wj-flex-grid-column header="Expenses" binding="expenses" />
		</wj-flex-grid>
	</main>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

const data = ref(_getData());

function _getData() {
    // generate some random data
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
</script>

<style>
.wj-flexgrid {
	height: 150px;
	margin: 10px 0;
}
</style>