<template>
    <main class="container-fluid">
        <wj-collection-view-navigator :byPage="true" headerFormat="Page {currentPage:n0} of {pageCount:n0}"
            :cv="data" />
        <wj-flex-grid :isReadOnly=true :alternatingRowStep=0 headersVisibility="Column" :itemsSource="data" />
    </main>
</template>

<script setup>
import { ODataCollectionView } from "@mescius/wijmo.odata";
import { ref } from "vue";

const data = ref(getData());

function getData() {
    var url = "https://services.odata.org/Northwind/Northwind.svc";
    return new ODataCollectionView(url, "Customers", {
        pageSize: 6,
        pageOnServer: true,
        sortOnServer: true,
    });
}
</script>

