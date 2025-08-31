<template>
    <main class="container-fluid">
        <wj-flex-grid :itemsSource="data" :autoGenerateColumns="false" :allowResizing="'None'"
            :initialized="autoSizeColumns" :loadedRows="autoSizeColumns" :rowEditEnded="autoSizeColumns"
            :cellEditEnded="autoSizeColumn">
            <wj-flex-grid-column :binding="'id'" :header="'ID'" :minWidth="60" :isReadOnly="true"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'countries'" :header="'Countries'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'sales'" :header="'Sales'" :minWidth="80"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'expenses'" :header="'Expenses'" :minWidth="80"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function autoSizeColumns(grid) {
    grid.autoSizeColumns();
}

function autoSizeColumn(grid, e) {
    grid.autoSizeColumn(e.col);
}
</script>

<style>
.wj-flexgrid {
    max-height: 300px;
}
</style>