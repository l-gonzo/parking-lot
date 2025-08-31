<template>
    <main class="container-fluid">
        <p>
            For example, the grid below does not allow dragging
            the 'country' column to the last or first positions:
        </p>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="flexInitialized"></wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const _theColumn = ref("");

function flexInitialized(flexgrid) {
    // prevent 'country' column from being dragged to index 0
    flexgrid.draggingColumn.addHandler((s, e) => {
        _theColumn.value = s.columns[e.col].binding;
    });
    flexgrid.draggingColumnOver.addHandler((s, e) => {
        if (_theColumn.value == "country") {
            if (e.col == 0 || e.col == s.columns.length - 1) {
                e.cancel = true;
            }
        }
    });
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