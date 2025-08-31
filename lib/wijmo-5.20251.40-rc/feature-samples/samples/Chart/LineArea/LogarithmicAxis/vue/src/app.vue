<template>
    <div class="container-fluid">
        <wj-flex-chart :itemsSource="data" header="Logarithmic Axis" bindingX="x" chartType="Scatter"
            :palette="palette">
            <wj-flex-chart-series binding="y"></wj-flex-chart-series>
            <wj-flex-chart-trend-line name="Trendline" binding="y" :sampleCount=100></wj-flex-chart-trend-line>
            <wj-flex-chart-axis wjProperty="axisX" :logBase=10></wj-flex-chart-axis>
            <wj-flex-chart-animation></wj-flex-chart-animation>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(
    (() => {
        let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
        let rand = Math.floor(Math.random() * palettes.length);
        //
        return Palettes[palettes[rand]];
    })(),
);
</script>

<style>
body {
    margin-bottom: 24px;
}
</style>