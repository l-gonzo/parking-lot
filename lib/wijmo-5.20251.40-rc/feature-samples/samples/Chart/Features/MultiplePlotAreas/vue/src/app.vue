<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-flex-chart :itemsSource="data" header="Sales, Expenses, and Downloads" bindingX="country"
                :palette="palette" :initialized="initializeChart">
                <wj-flex-chart-series binding="sales" name="Sales"></wj-flex-chart-series>
                <wj-flex-chart-series binding="expenses" name="Expenses"></wj-flex-chart-series>
                <wj-flex-chart-series binding="downloads" name="Downloads" chartType="LineSymbols">
                    <wj-flex-chart-axis wjProperty="axisY" position="Left" :plotArea="plot"></wj-flex-chart-axis>
                </wj-flex-chart-series>
                <wj-flex-chart-plot-area :row="0" name="amounts" height="2*"></wj-flex-chart-plot-area>
                <wj-flex-chart-plot-area :row="1" name="spacer" :height="25"></wj-flex-chart-plot-area>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray } from "@mescius/wijmo";
import { Palettes, PlotArea } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(getRandomPalette());
const plot = ref(null);

function initializeChart(flex) {
    let p = new PlotArea();
    p.row = flex.plotAreas.length;
    p.name = "quantities";
    p.height = "*";
    flex.plotAreas.push(p);
    plot.value = p;
}

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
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