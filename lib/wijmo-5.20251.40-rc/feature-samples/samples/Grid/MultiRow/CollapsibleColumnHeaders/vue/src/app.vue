<template>
    <div class="container-fluid">
        <wj-multi-row id="chMultiRow" :itemsSource="orders" :layoutDefinition="threeLines"
            :collapsedHeaders="collapsedHeaders" :showHeaderCollapseButton="showHeaderCollapseButton"
            :initialized="initializeMultiRow" />
        <div>
            <label>
                Collapsed Headers
                <wj-combo-box :displayMemberPath="'name'" :selectedValuePath="'value'"
                    :itemsSource="cbCollapsedHeadersSource" :selectedValue="collapsedHeaders"
                    :selectedIndexChanged="selectedIndexChanged" />
            </label>
            <label>
                Show Header Collapse Button
                <input type="checkbox" v-model="showHeaderCollapseButton">
            </label>
        </div>
    </div>
</template>

<script setup>
import * as wjMultirow from "@mescius/wijmo.grid.multirow";
import { getData } from "./data";
import * as wjInput from "@mescius/wijmo.input";
import { ref } from "vue";

let appData = getData();

const orders = ref(appData.orders);
const threeLines = ref(appData.ldThreeLines);
const collapsedHeaders = ref(true);
const showHeaderCollapseButton = ref(true);
const cbCollapsedHeadersSource = ref([
    { name: "true", value: true },
    { name: "false", value: false },
    { name: "null", value: null },
]);

function selectedIndexChanged(sender) {
    collapsedHeaders.value = sender.selectedValue;
}

function initializeMultiRow(sender) {
    sender.collapsedHeadersChanged.addHandler(() => {
        collapsedHeaders.value = sender.collapsedHeaders;
    });
}
</script>

<style>
#chMultiRow {
    height: 400px;
    width: 600px;
    margin: 6px 0;
}

.wj-combobox {
    width: 120px;
}
</style>