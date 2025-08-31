<template>
    <main class="container-fluid">
        <wj-flex-grid :itemsSource="data"></wj-flex-grid>
        <wj-flex-grid :itemsSource="data" :headersVisibility="'None'" :allowResizing="'ColumnsAllCells'"></wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
.wj-flexgrid {
    height: 200px;
    margin-bottom: 24pt;
}
</style>