<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :imeEnabled=true :itemsSource="data">
            <wj-flex-grid-column binding="id" header="#" :width="50" :isReadOnly=true></wj-flex-grid-column>
            <wj-flex-grid-column binding="en" header="English"></wj-flex-grid-column>
            <wj-flex-grid-column binding="ja" header="Japanese"></wj-flex-grid-column>
            <wj-flex-grid-column binding="pop" header="Pop (tho)" format="n0,"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data.js";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
.wj-flexgrid {
    max-height: 200px;
    margin-bottom: 12px;
}

body {
    margin-bottom: 48px;
}
</style>