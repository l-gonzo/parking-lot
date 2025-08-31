<template>
	<main class="container-fluid">
		<wj-flex-grid class="no-scrollbars" :itemsSource="data" :initialized="initializeGrid">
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
    flex.value.hostElement.addEventListener("wheel", (e) => {
        let root = flex.value.hostElement.querySelector('[wj-part="root"]');
        if (root) {
            root.scrollTop += 32 * (e.deltaY < 0 ? -1 : +1);
            e.preventDefault();
        }
    });
}

function _getData() {
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(",");
    let data = [];
    for (let i = 0; i < 50; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid {
	max-height: 250px;
}

.no-scrollbars.wj-flexgrid [wj-part=root] {
	overflow: hidden !important;
}
</style>