<template>
    <div class="container-fluid">
        <wj-flex-chart :itemsSource="data" bindingX="month" chartType="SplineSymbols" header="Monthly Mean Temperature"
            :rotated="true" :symbolSize="12" :palette="palette" tooltipContent='<b>{seriesName}</b><br>{value:n1}°C'>
            <wj-flex-chart-axis wjProperty="axisX" format='n"°C"'></wj-flex-chart-axis>
            <wj-flex-chart-axis wjProperty="axisY" :reversed="true" :majorGrid="false"
                :minorGrid="true"></wj-flex-chart-axis>
            <wj-flex-chart-series binding="ny" name="New York 🗽"
                :style="{ fill: 'white', strokeWidth: 1 }"></wj-flex-chart-series>
            <wj-flex-chart-series binding="la" name="Los Angeles 🌴"
                :style="{ fill: 'white', strokeWidth: 1 }"></wj-flex-chart-series>
            <wj-flex-chart-animation animationMode="Point"></wj-flex-chart-animation>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { Palettes } from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
.wj-flexchart {
    max-width: 800px;
}

.container-fluid .wj-flexchart .wj-axis-x .wj-line {
    stroke-width: 0.5px;
}
</style>