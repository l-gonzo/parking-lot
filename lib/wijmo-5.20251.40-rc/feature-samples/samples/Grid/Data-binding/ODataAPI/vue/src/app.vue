<template>
    <main class="container-fluid">
        <p>{{ itemCount }}</p>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="customers" :isReadOnly="true" :initialized="flexInitialized">
            <wj-flex-grid-filter></wj-flex-grid-filter>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import { ODataCollectionView } from "@mescius/wijmo.odata";
import { ref } from "vue";

const itemCount = ref("");
const customers = ref(
    new ODataCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Customers", {
        sortOnServer: true,
        filterOnServer: true,
    }),
);

function flexInitialized(flexgrid) {
    flexgrid.loadedRows.addHandler(() => {
        itemCount.value = flexgrid.rows.length + " items";
    });
}
</script>

<style>
.wj-flexgrid {
    height: 400px;
    margin: 6px 0;
}
</style>