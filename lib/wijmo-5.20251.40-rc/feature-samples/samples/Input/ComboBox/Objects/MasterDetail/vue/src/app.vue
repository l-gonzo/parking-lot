<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theCombo">Select an item:</label>
            <wj-combo-box id="theCombo" :displayMemberPath="'country'" :itemsSource="data"
                :initialized="initCombo" :selectedIndexChanged="indexChanged"></wj-combo-box>
        </div>
        <div v-if="selectedItem">
            <div>Country: <b>{{ theCombo.selectedItem.country }}</b></div>
            <div>GDP (M$/yr): <b>{{ formatCurrency(theCombo.selectedItem.gdpm) }}</b></div>
            <div>Population (thousands): <b>{{ formatNumber(theCombo.selectedItem.popk) }}</b></div>
            <div>GRP/Capita: <b>{{ formatCurrency(theCombo.selectedItem.gdpcap) }}</b></div>
            <div>Rank: <b>{{ theCombo.selectedItem.id }}</b></div>
        </div>
    </main>
</template>

<script setup>
import { getData } from "./data";
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

const theCombo = ref({});
const selectedItem = ref(null);
const data = ref(getData());

function initCombo(combo) {
    theCombo.value = combo;
    selectedItem.value = combo.selectedItem;
}

function indexChanged(sender, e) {
    selectedItem.value = sender.selectedItem;
}

function formatCurrency(number) {
    return wijmo.Globalize.format(number, "c0");
}

function formatNumber(number) {
    return wijmo.Globalize.format(number, "n0");
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>