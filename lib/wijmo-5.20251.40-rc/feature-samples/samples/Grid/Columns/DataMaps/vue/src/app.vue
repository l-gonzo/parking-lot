<template>
	<main class="container-fluid">
		<wj-flex-grid :itemsSource="data" :initialized="mainGridInitialized">
			<wj-flex-grid-column header="Customer" binding="customer" width="1.5*"
				:dataMap="customerMap"></wj-flex-grid-column>
			<wj-flex-grid-column header="Country" binding="country" width="*"
				:dataMap="countries"></wj-flex-grid-column>
			<wj-flex-grid-column header="Downloads" binding="downloads" width="*" format="n0"></wj-flex-grid-column>
			<wj-flex-grid-column header="Sales" binding="sales" width="*" format="n0"></wj-flex-grid-column>
			<wj-flex-grid-column header="Expenses" binding="expenses" width="*" format="n0"></wj-flex-grid-column>
		</wj-flex-grid>
		<p>
			And here is another grid showing all the customers.
			If you edit their names, you will see the change in the
			top grid:</p>
		<wj-flex-grid :itemsSource="customers" :initialized="dataMapGridInitialized"></wj-flex-grid>
	</main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

const countries = ref("US,Germany,UK,Japan,Sweden,Norway,Denmark".split(","));
const customers = ref([
    { id: 0, name: "Paul Perkins", address: "123 Main St" },
    { id: 1, name: "Susan Smith", address: "456 Grand Ave" },
    { id: 2, name: "Joan Jett", address: "789 Broad St" },
    { id: 3, name: "Don Davis", address: "321 Shattuck Ave" },
]);
const data = ref(null);
const customerMap = ref(null);
const mainGrid = ref(null);

function mainGridInitialized(mainGridref) {
    mainGrid.value = mainGridref;
}

function dataMapGridInitialized(flexgrid) {
    data.value = _getData();
    customerMap.value = new wjcGrid.DataMap(customers.value, "id", "name");

    flexgrid.rowEditEnded.addHandler(() => {
        let column = mainGrid.value.getColumn("customer");
        if (column) {
            column.dataMap = new wjcGrid.DataMap(customers.value, "id", "name");
        }
        mainGrid.value.refresh(); // update customer names on the main grid
    });
}

function _getData() {
    let data = [];
    for (let i = 0; i < countries.value.length; i++) {
        data.push({
            id: i,
            country: countries.value[i],
            customer: customers.value[i % customers.value.length].id,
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
</style>