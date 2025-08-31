<template>
    <div class="container-fluid">
        <div class="form-check">
            <label for="interpolateNulls" class="form-check-label">interpolateNulls:</label>
            <input id="interpolateNulls" type="checkbox" class="form-check-input" :checked="interpolateNulls"
                @click="onCheckboxClick">
        </div>

        <wj-flex-chart :itemsSource="data" header="24 Hours CPU Utilization and Temperature" bindingX="time"
            chartType="Line" :interpolateNulls="interpolateNulls" :palette="palette">
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-series binding="utilization" name="Utilization(%)"></wj-flex-chart-series>
            <wj-flex-chart-series binding="temperature" name="Temperature(°C)"></wj-flex-chart-series>
            <wj-flex-chart-animation animationMode="Point"></wj-flex-chart-animation>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const interpolateNulls = ref(false);
const palette = ref(null);

function onCheckboxClick(e) {
    interpolateNulls.value = e.target.checked;
}
</script>

<style>
label {
    margin-right: 3px;
}

body {
    margin-bottom: 24px;
}
</style>