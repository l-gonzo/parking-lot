<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="secondaryAxis">Secondary Y Axis</label>
            <input id="secondaryAxis" type="checkbox" checked="checked" v-on:change="saChange">
            <wj-flex-chart bindingX="country" :itemsSource="data" :palette="palette" :initialized="initializeChart">
                <wj-flex-chart-series binding="sales" name="Sales"></wj-flex-chart-series>
                <wj-flex-chart-series binding="expenses" name="Expenses"></wj-flex-chart-series>
                <wj-flex-chart-series binding="downloads" name="Downloads" chartType="LineSymbols">
                    <wj-flex-chart-axis wjProperty="axisY" position="Right" title="Downloads (k)" format="n0," :min="0"
                        :axisLine="true"></wj-flex-chart-axis>
                </wj-flex-chart-series>
                <wj-flex-chart-axis wjProperty="axisY" format="n0," title="Sales/Expenses (US$ k)"
                    :axisLine="true"></wj-flex-chart-axis>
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
const ser = ref(null);
const axisY = ref(null);

function initializeChart(flex) {
    ser.value = flex.series[2];
    axisY.value = ser.value.axisY;
}

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}

function saChange(sa) {
    ser.value.axisY = sa.target.checked ? axisY.value : null;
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