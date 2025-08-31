<template>
    <div class="container-fluid">
        <wj-multi-row :itemsSource="groupedOrders" :layoutDefinition="threeLines" :showGroups="true"
            :groupHeaderFormat="'{name}: <b>{value} </b>({count:n0} items)'" :initialized="initialized"></wj-multi-row>
        <button class="btn" @click="onCollapseClick()">Collapse All</button>
        <button class="btn" @click="onExpandClick()">Expand All</button>
        <label>
            <input type="checkbox" checked @click="onShowGroupClick($event)">
            Show Groups
        </label>
    </div>
</template>

<script setup>
import * as wjMultirow from "@mescius/wijmo.grid.multirow";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const groupedOrders = ref(null);
const threeLines = ref(null);
const groupMultirow = ref(null);

onMounted(function () {
    let appData = getData();
    groupedOrders.value = appData.groupedOrders;
    threeLines.value = appData.ldThreeLines;
});

function onShowGroupClick(e) {
    groupMultirow.value.showGroups = e.target.checked;
}

function onCollapseClick() {
    groupMultirow.value.collapseGroupsToLevel(0);
}

function onExpandClick() {
    groupMultirow.value.collapseGroupsToLevel(10);
}

function initialized(groupMultirowref) {
    groupMultirow.value = groupMultirowref;
}
</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}
</style>