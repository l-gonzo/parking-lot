<template>
	<main class="container-fluid">
		<button @click="scrollIntoView" class="btn btn-default">
			Scroll Row 100 Into View
		</button>
		<button @click="scrollToTop" class="btn btn-default">
			Set Top Cell to Row 100
		</button>
		<wj-flex-grid :itemsSource="data" :initialized="initializeGrid">
		</wj-flex-grid>
	</main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

const data = ref(null);
const flex = ref(null);

function initializeGrid(flexref) {
    data.value = _getData();
    flex.value = flexref;
}

function scrollIntoView() {
    flex.value.scrollIntoView(100, -1);
}

function scrollToTop() {
    // get cell rect, adjust scrollPosition.y to bring it to the top
    let rc = flex.value.cells.getCellBoundingRect(100, 0, true);
    flex.value.scrollPosition = new wjcCore.Point(flex.value.scrollPosition.x, -rc.top);
}

function _getData() {
    let countries = "US,Germany,UK,Japan,Sweden,Norway,Denmark".split(","),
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
.wj-flexgrid {
	max-height: 200px;
	margin: 12px 0;
}

body {
	margin-bottom: 20px;
}
</style>