<template>
    <div class="container-fluid">
        <wj-flex-grid :itemsSource="view" :allowAddNew="true" :allowDelete="true">
        </wj-flex-grid>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const view = ref(
    new wijmo.CollectionView(getData(), {
        sortDescriptions: ["country"],
    }),
);
</script>

<style>
.wj-flexgrid {
    height: 300px;
}
</style>