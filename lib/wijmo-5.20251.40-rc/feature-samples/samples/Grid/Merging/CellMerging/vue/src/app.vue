<template>
    <main class="container-fluid">
        <wj-flex-grid :itemsSource="data" :allowMerging="'Cells'" :isReadOnly="true" :alternatingRowStep="0">
            <wj-flex-grid-column :binding="'country'" :header="'Country'" :allowMerging="true"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'sales'" :header="'Sales'" :format="'n2'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'expenses'" :header="'Expenses'" :format="'n2'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'active'" :header="'Active'" :allowMerging="true"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

const data = ref(
    new wjCore.CollectionView(getData(), {
        sortDescriptions: ["country", "active"],
    }),
);

function getData() {
    var countries = "US,Germany,UK,Japan".split(",");
    var data = [];
    for (var i = 0; i < 20; i++) {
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
    margin-bottom: 12px;
}

body {
    margin-bottom: 24px;
}
</style>