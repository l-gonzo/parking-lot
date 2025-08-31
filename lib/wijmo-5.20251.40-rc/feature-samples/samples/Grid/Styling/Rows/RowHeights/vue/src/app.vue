<template>
    <main class="container-fluid">
        <h3>
            Default Cell Padding: 3px
        </h3>
        <wj-flex-grid :items-source="data" />

        <h3>
            Custom Cell Padding: 8px
        </h3>
        <wj-flex-grid id="theGridTallRows" :items-source="data" />
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin: 10px 0;
}

#theGridTallRows.wj-flexgrid .wj-cell {
    padding: 8px;
}
</style>