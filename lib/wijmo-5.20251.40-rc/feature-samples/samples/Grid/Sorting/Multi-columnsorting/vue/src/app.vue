<template>
    <main class="container-fluid">
        <wj-flex-grid :itemsSource="data" :allowSorting="'MultiColumn'" />
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData(200));
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin-bottom: 12px;
}
</style>