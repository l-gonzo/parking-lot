<template>
    <div class="container-fluid">

        <wj-combo-box :itemsSource="countries" :textChanged="countryChanged" />

        <wj-collection-view-navigator :cv="customers" :byPage="true" headerFormat="Page {current:n0}" />

        <wj-flex-grid selectionMode="MultiRange" :showMarquee="true" :isReadOnly="true" :itemsSource="customers">
            <wj-flex-grid-column binding="CustomerID" header="Customer ID" />
            <wj-flex-grid-column binding="CompanyName" header="Company Name" :width="200" />
            <wj-flex-grid-column binding="ContactName" header="Contact Name" :width="150" />
            <wj-flex-grid-column binding="City" />
            <wj-flex-grid-column binding="Country" />
        </wj-flex-grid>

    </div>
</template>

<script setup>
import { Firestore, Collection } from "@mescius/wijmo.cloud";
import { ref } from "vue";

// create the Firestore data source
const API_KEY = "AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y";
const PROJECT_ID = "test-9c0be";
const fireStore = new Firestore(PROJECT_ID, API_KEY);

// load the Customers collection (selected fields, server-side paging)
const countries = ref("Brazil,France,Germany,UK,USA".split(","));
const data = new Collection(fireStore, "Customers", {
    sortDescriptions: ["CustomerID"],
    fields: ["CustomerID", "CompanyName", "ContactName", "City", "Country"],

    pageSize: 6,
    pageOnServer: true,
}).where("Country", "==", countries.value[0]);
const customers = ref(data);

function countryChanged(countryCombo) {
    customers.value.where("Country", "==", countryCombo.text);
    customers.value.moveToFirstPage();
}
</script>

<style>
.wj-flexgrid {
    margin: 1em 0;
}

.wj-combobox {
    margin-right: 1em;
}
</style>