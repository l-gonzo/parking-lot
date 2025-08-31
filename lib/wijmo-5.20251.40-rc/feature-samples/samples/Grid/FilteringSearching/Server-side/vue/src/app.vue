<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :isReadOnly="true">
            <wj-flex-grid-filter :defaultFilterType="'Condition'"></wj-flex-grid-filter>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcCore from "@mescius/wijmo";
import * as wjcGridFilter from "@mescius/wijmo.grid.filter";
import * as wjcOData from "@mescius/wijmo.odata";
import { ref } from "vue";

const data = ref(
    new wjcOData.ODataCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Customers", {
        filterOnServer: true,
        sortOnServer: true,
    }),
);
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