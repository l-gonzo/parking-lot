<template>
    <main class="container-fluid">
        <label>
            Allow Quick-Editing
            <input v-model="quickEdit" type="checkbox" checked="true">
        </label>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="initializeGrid">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const quickEdit = ref(true);

function initializeGrid(flex) {
    flex.beginningEdit.addHandler((s, e) => {
        if (e.data.type == "keypress" && !quickEdit.value) {
            e.cancel = true;
        }
    });
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin-bottom: 12px;
}

.header {
    display: inline-block;
    width: 150px;
    text-align: right;
    font-weight: normal;
}
</style>