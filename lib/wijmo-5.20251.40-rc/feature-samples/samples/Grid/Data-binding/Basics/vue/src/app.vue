<template>
    <main class="container-fluid">
        <p v-html="selectedItem"></p>
        <wj-flex-grid :itemsSource="data" :initialized="flexInitialized">
            <wj-flex-grid-column :header="'Country'" :binding="'country'" width="2*" />
            <wj-flex-grid-column :header="'Sales'" :binding="'sales'" width="*" format="n2" />
            <wj-flex-grid-column :header="'Expenses'" :binding="'expenses'" width="*" format="n2" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(_getData());
const selectedItem = ref("");
const flex = ref(null);

function flexInitialized(flexgrid) {
    flex.value = flexgrid;
    // sort the data by country
    let sd = new wjcCore.SortDescription("country", true);
    flexgrid.collectionView.sortDescriptions.push(sd);
    flexgrid.collectionView.currentChanged.addHandler(_updateCurrentInfo.bind(this));
    _updateCurrentInfo();
}

function _getData() {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }

    return data;
}

function _updateCurrentInfo() {
    selectedItem.value = wjcCore.format("Country: <b>{country}</b>, Sales: <b>{sales:c0}</b> Expenses: <b>{expenses:c0}</b>", flex.value.collectionView.currentItem);
}
</script>

<style>
.wj-flexgrid {
    height: 400px;
    margin: 6px 0;
}
</style>