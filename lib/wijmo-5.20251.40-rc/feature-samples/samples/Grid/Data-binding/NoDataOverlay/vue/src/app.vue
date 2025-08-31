<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="initializeGrid" :noDataOverlayContent="'No data available'">
            <wj-flex-grid-column header="Country" binding="country" width="2*" isReadOnly></wj-flex-grid-column>
            <wj-flex-grid-column header="Sales" binding="sales" width="*" isReadOnly></wj-flex-grid-column>
            <wj-flex-grid-column header="Expenses" binding="expenses" width="*" isReadOnly></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { ref } from "vue";

const data = ref(null);

function initializeGrid() {
    data.value = [];
}

</script>

<style>
.wj-flexgrid {
    max-height: 220px;
    margin: 10px;
}

body {
    margin-bottom: 24px;
}
</style>