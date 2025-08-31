<template>
    <div class="container-fluid">
        <wj-multi-row :initialized="initSlip" :itemsSource="orders" :layoutDefinition="layoutDefinition"></wj-multi-row>
        <br />
        <button class="btn btn-default" @click="onFreezeClick" v-html="textContent">
        </button>
    </div>
</template>

<script setup>
import { generateAppData } from "./data";
import { ref } from "vue";

let data = generateAppData();

const orders = ref(data.orders);
const layoutDefinition = ref(data.ldTwoLines);
const textContent = ref("Freeze");
const freezeMultirow = ref(null);

function initSlip(freezeMultirowref) {
    freezeMultirow.value = freezeMultirowref;
}

function onFreezeClick() {
    freezeMultirow.value.frozenColumns = freezeMultirow.value.frozenColumns ? 0 : 2;
    freezeMultirow.value.frozenRows = freezeMultirow.value.frozenRows ? 0 : 2;
    textContent.value = freezeMultirow.value.frozenRows == 0 ? "Freeze" : "Unfreeze";
}
</script>

<style>
@import "./node_modules/bootstrap/dist/css/bootstrap.css";

.wj-control.wj-multirow {
    height: 400px;
    width: 600px;
    margin: 6px 0;
}

/* custom styling for frozen cells */
.wj-flexgrid .wj-cell.wj-frozen:not(.wj-header):not(.wj-group):not(.wj-state-selected):not(.wj-state-multi-selected) {
    background-color: #f3fbcc;
}
</style>