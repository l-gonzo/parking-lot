<template>
    <main class="container-fluid">
        <wj-flex-grid :autoRowHeights="true" :autoGenerateColumns="false" :itemsSource="data">
            <wj-flex-grid-column :binding="'id'" :header="'ID'" :minWidth="60" :isReadOnly="true"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'countries'" :header="'Countries'" :width="'*'"
                :wordWrap="true"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'sales'" :header="'Sales'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'expenses'" :header="'Expenses'"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 300px;
    width: 720px;
}
</style>