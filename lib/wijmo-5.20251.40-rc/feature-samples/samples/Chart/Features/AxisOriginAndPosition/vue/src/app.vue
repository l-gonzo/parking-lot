<template>
    <div class="container">
        <wj-flex-chart chartType="Scatter" tooltipContent="" bindingX="x" :itemsSource="data" :palette="palette">
            <wj-flex-chart-axis wjProperty="axisY" :axisLine="true" :majorGrid="false" :origin="0" :majorUnit="1"
                :max="1" :min="-1" :labels="false"></wj-flex-chart-axis>
            <wj-flex-chart-axis wjProperty="axisX" :origin="0" :axisLine="true" :majorUnit="1" :max="1" :min="-1"
                :labels="false"></wj-flex-chart-axis>
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-series name="data1" binding="y1"></wj-flex-chart-series>
            <wj-flex-chart-series name="data2" binding="y2"></wj-flex-chart-series>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData(750));
const palette = ref(getRandomPalette());

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
</script>

<style>
.container .wj-flexchart {
    height: 600px;
    width: 600px;
    margin: 10px 0;
}

body {
    margin-bottom: 24px;
}
</style>