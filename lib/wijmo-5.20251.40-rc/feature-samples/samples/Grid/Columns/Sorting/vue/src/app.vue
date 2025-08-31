<template>
	<main class="container-fluid">
		<label>
			allowSorting:
			<wj-combo-box :itemsSource="allowSortingOptions" :selectedIndex="allowSorting"
				:selectedIndexChanged="allowSortingChanged" />
		</label>
		<wj-flex-grid :itemsSource="view" :allowSorting="allowSorting" />
	</main>
</template>

<script setup>
import { CollectionView } from "@mescius/wijmo";
import { AllowSorting } from "@mescius/wijmo.grid";
import { ref } from "vue";

const view = ref(new CollectionView(getData()));
const allowSortingOptions = ref("None,SingleColumn,MultiColumn".split(","));
const allowSorting = ref(AllowSorting.MultiColumn);

function allowSortingChanged(s) {
    view.value.sortDescriptions.clear();
    allowSorting.value = s.selectedIndex;
}

// generate some random data
function getData() {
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
	margin: 10px 0;
}

label {
	display: block;
}
</style>