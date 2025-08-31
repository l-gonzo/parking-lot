<template>
    <div class="container-fluid">
        <div class="form-check">
            <label for="axisOrigin">Set Axis Origin to Zero</label>
            <input id="axisOrigin" @click="changeAxisOrigin" type="checkbox">
        </div>

        <wj-flex-chart chartType="Scatter" bindingX="x" :initialized="chartInitialized">
            <wj-flex-chart-axis wjProperty="axisY" :axisLine=true>
            </wj-flex-chart-axis>
            <wj-flex-chart-series name="Experiment 1" :itemsSource="series1" bindingX="x" binding="y">
            </wj-flex-chart-series>
            <wj-flex-chart-series name="Experiment 2" :itemsSource="series2" bindingX="x" binding="y">
            </wj-flex-chart-series>
            <wj-flex-chart-series name="Experiment 3" :itemsSource="series3" bindingX="x" binding="y">
            </wj-flex-chart-series>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const series1 = ref(getData(50, 0, 3));
const series2 = ref(getData(40, 100, 12));
const series3 = ref(getData(30, -100, 24));
const chart = ref(null);

function chartInitialized(sender) {
    chart.value = sender;
}

function changeAxisOrigin(e) {
    let origin = e.target.checked ? 0 : null;
    chart.value.axisX.origin = origin;
    chart.value.axisY.origin = origin;
}
</script>

<style>
.container-fluid .wj-flexchart {
    height: 300px;
    margin: 10px 0;
}

body {
    margin-bottom: 24pt;
}
</style>