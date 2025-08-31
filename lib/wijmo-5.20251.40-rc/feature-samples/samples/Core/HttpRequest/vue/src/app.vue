<template>
    <div class="container-fluid">
        <wj-flex-grid v-if="data" :isReadOnly="true" :itemsSource="data">
            <wj-flex-grid-column :binding="'CategoryID'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'CategoryName'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'Description'" :width="'*'"></wj-flex-grid-column>
        </wj-flex-grid>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

const data = ref([]);

wijmo.httpRequest(
    "https://services.odata.org/Northwind/Northwind.svc/Categories",
    {
        data: {
            '$format': 'json',
            '$select': 'CategoryID,CategoryName,Description'
        },
        success: xhr => {
            data.value = JSON.parse(xhr.responseText).value;
        }
    }
);
</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 200px;
}
</style>