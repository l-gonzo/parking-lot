<template>
    <div class="container-fluid">
        <wj-flex-chart :itemsSource="data" header="CPU Utilization" bindingX="x" chartType="Line"
            :initialized="onChartInitialized">
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-axis wjProperty="axisX" position="None"></wj-flex-chart-axis>
            <wj-flex-chart-axis wjProperty="axisY" title="Utilization(%)" :min=0 :max=100>
            </wj-flex-chart-axis>
            <wj-flex-chart-series binding="y"></wj-flex-chart-series>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getData(200));
const chart = ref(null);

onMounted(function () {
    $_addPoints();
});

function onChartInitialized(sender) {
    chart.value = sender;
}

function $_addPoints() {
    // append new points, remove old points
    let arr = chart.value.collectionView.sourceCollection,
        pt = arr[arr.length - 1],
        y = Math.random() * 100;
    //
    arr.push({ x: pt.x + 1, y: y });
    arr.splice(0, 1);
    //
    // update chart
    chart.value.collectionView.refresh();
    //
    // and keep updating
    setTimeout(() => $_addPoints(), 1000);
}
</script>

<style>
.container-fluid .wj-flexchart {
    height: 250px;
}

body {
    margin-bottom: 24pt;
}
</style>