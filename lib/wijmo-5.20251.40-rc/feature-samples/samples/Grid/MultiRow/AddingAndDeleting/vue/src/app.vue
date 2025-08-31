<template>
    <div class="container-fluid">
        <wj-multi-row :itemsSource="newOrders" :layoutDefinition="threeLines" :showGroups="false" :allowAddNew="true"
            :allowDelete="true" :initialized="initialized"></wj-multi-row>
        <label>
            <input id="ckbAllNew" type="checkbox" checked @click="onAllNewClick($event)">
            Allow Add New
        </label>
        <br>
        <label>
            <input id="ckbAllDelete" type="checkbox" checked @click="onAllDeleteClick($event)">
            Allow Delete
        </label>
    </div>
</template>

<script setup>
import * as wjMultirow from "@mescius/wijmo.grid.multirow";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const newOrders = ref(null);
const threeLines = ref(null);
const adMultirow = ref(null);

onMounted(function () {
    let appData = getData();
    newOrders.value = appData.addNewOrders;
    threeLines.value = appData.ldThreeLines;
});

function onAllNewClick(e) {
    adMultirow.value.allowAddNew = e.target.checked;
}

function onAllDeleteClick(e) {
    adMultirow.value.allowDelete = e.target.checked;
}

function initialized(adMultirowref) {
    adMultirow.value = adMultirowref;
}
</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}
</style>