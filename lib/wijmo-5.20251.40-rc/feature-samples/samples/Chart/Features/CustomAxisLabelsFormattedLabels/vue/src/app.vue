<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-flex-chart header="Country GDP" bindingX="country" :itemsSource="data" :palette="palette">
                <wj-flex-chart-axis wjProperty="axisY" :itemFormatter="itemFormatter"></wj-flex-chart-axis>
                <wj-flex-chart-series name="2014" binding="2014"></wj-flex-chart-series>
                <wj-flex-chart-series name="2015" binding="2015"></wj-flex-chart-series>
                <wj-flex-chart-series name="2016" binding="2016"></wj-flex-chart-series>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(getRandomPalette());

function itemFormatter(_, label) {
    if (label.val >= 10000000) {
        label.cls = "high-value";
    } else if (label.val < 5000000) {
        label.cls = "low-value";
    }
    return label;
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

.high-value {
    fill: darkgreen;
    font-weight: bold;
}

.low-value {
    fill: darkred;
}
</style>