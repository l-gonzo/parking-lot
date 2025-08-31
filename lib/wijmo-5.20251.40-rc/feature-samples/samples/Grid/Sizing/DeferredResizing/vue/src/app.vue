<template>
    <main class="container-fluid">
        <label for="deferResizing">Defer Resizing
            <input id="deferResizing" type="checkbox" checked="checked" v-model="deferResizing"></label>
        <wj-flex-grid :itemsSource="data" :deferResizing="deferResizing"></wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const deferResizing = ref(true);
</script>

<style>
.wj-flexgrid {
    max-height: 500px;
    margin: 6px 0;
}
</style>