<template>
    <div class="container-fluid">
        <wj-multi-row :itemsSource="orders" :layoutDefinition="threeLines" :initialized="initialized"></wj-multi-row>
    </div>
</template>

<script setup>
import * as wjMultirow from "@mescius/wijmo.grid.multirow";
import * as wjGridFilter from "@mescius/wijmo.grid.filter";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const orders = ref(null);
const threeLines = ref(null);
const filterMultirow = ref(null);

onMounted(function () {
    let appData = getData();
    orders.value = appData.orders;
    threeLines.value = appData.ldThreeLines;
});

function initialized(filterMultirowref) {
    filterMultirow.value = filterMultirowref;
    new wjGridFilter.FlexGridFilter(filterMultirowref);
}
</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}
</style>