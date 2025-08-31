<template>
    <div class="container-fluid">
        <wj-flex-radar bindingX="country" chartType="Area" :palette="palette" :initialized="initialized">
            <wj-flex-radar-axis wjProperty="axisY" :min="0" :max="100"></wj-flex-radar-axis>
            <wj-flex-radar-series binding="sales" name="Sales"></wj-flex-radar-series>
            <wj-flex-radar-series binding="downloads" name="Downloads"></wj-flex-radar-series>
            <wj-flex-chart-animation easing="Linear" animationMode="Series" :duration="500"></wj-flex-chart-animation>
        </wj-flex-radar>
    </div>
</template>

<script setup>
import { getData } from "./data";
import * as wjChart from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());

function initialized(theChart) {
    setTimeout(function () {
        theChart.itemsSource = data.value;
    }, 200);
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