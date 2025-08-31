<template>
    <div class="container-fluid">
        <div class="form-group">
            <p>
                Save as:
                <button class="btn btn-default" v-on:click="exportChart('png')">PNG</button>
                <button class="btn btn-default" v-on:click="exportChart('jpeg')">JPEG</button>
                <button class="btn btn-default" v-on:click="exportChart('svg')">SVG</button>
            </p>
            <wj-flex-chart header="Phase II Test Results" chartType="Scatter" :initialized="chartInitialized">
                <wj-flex-chart-series name="Experiment 1" :itemsSource="data1" bindingX="x" binding="y"></wj-flex-chart-series>
                <wj-flex-chart-series name="Experiment 2" :itemsSource="data2" bindingX="x" binding="y"></wj-flex-chart-series>
                <wj-flex-chart-series name="Experiment 3" :itemsSource="data3" bindingX="x" binding="y"></wj-flex-chart-series>
                <wj-flex-chart-axis wjProperty="axisY" :axisLine="true"></wj-flex-chart-axis>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import "@mescius/wijmo.chart.render";
import { ref } from "vue";

const data1 = ref(getData(50, 0, 3));
const data2 = ref(getData(40, 100, 12));
const data3 = ref(getData(30, -100, 24));
const theChart = ref(null);

function chartInitialized(flex) {
    theChart.value = flex;
}

function exportChart(type) {
    theChart.value.saveImageToFile("FlexChart." + type);
}
</script>

<style>
    body {
        margin-bottom: 24px;
    }

    .wj-flexchart {
        height: 300px;
        margin: 10px 0;
        background: white;
    }

    label {
        margin-right: 3px;
    }
</style>