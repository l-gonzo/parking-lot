<template>
    <main class="container-fluid">
        <p>This grid has a max-height set to 150 pixels:</p>
        <wj-flex-grid :itemsSource="data" style="max-height: 150px;"></wj-flex-grid>

        <p>
            And this grid is as tall as necessary to show all its
            content without vertical scrollbars:
        </p>
        <wj-flex-grid :itemsSource="data"></wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
#theGridFixed.wj-flexgrid {
    max-height: 150px;
}
</style>