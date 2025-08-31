<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="header">Header: </label>
            <wj-combo-box :text="header" :textChanged="headerChanged"></wj-combo-box><br>
            <label for="footer">Footer: </label>
            <wj-combo-box :text="footer" :textChanged="footerChanged"></wj-combo-box><br>
            <label for="xTitle">X-Axis Title: </label>
            <wj-combo-box :text="xTitle" :textChanged="xTitleChanged"></wj-combo-box><br>
            <label for="yTitle">Y-Axis Title: </label>
            <wj-combo-box :text="yTitle" :textChanged="yTitleChanged"></wj-combo-box><br>
            <label for="customTitles">Custom Titles: </label>
            <input id="customTitles" type="checkbox" v-model="customTitles" v-on:change="customTitleChange"><br>
            <label for="customLegend">Custom Legend: </label>
            <input id="customLegend" type="checkbox" v-model="customLegend" v-on:change="customLegendChange"><br>
            <label for="reverseLegends">Reverse Legends: </label>
            <input id="reverseLegends" type="checkbox" v-model="reverseLegends"><br>
            <label for="legendPosition">Legend Position: </label>
            <wj-combo-box :text="legendPosition" :textChanged="legendPositionChanged"
                :itemsSource="comboData"></wj-combo-box><br>
            <wj-flex-chart class="custom-titles custom-legend" bindingX="country" :header="header" :footer="footer"
                :itemsSource="data" :palette="palette" :initialized="initializeChart">
                <wj-flex-chart-legend :position="legendPosition" :reverse="reverseLegends"></wj-flex-chart-legend>
                <wj-flex-chart-axis wjProperty="axisX" :title="xTitle"></wj-flex-chart-axis>
                <wj-flex-chart-axis wjProperty="axisY" :title="yTitle"></wj-flex-chart-axis>
                <wj-flex-chart-series binding="sales" name="Sales"></wj-flex-chart-series>
                <wj-flex-chart-series binding="expenses" name="Expenses"></wj-flex-chart-series>
                <wj-flex-chart-series binding="downloads" name="Downloads"></wj-flex-chart-series>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData, getComboData } from "./data";
import { isArray, toggleClass } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const comboData = ref(getComboData());
const header = ref("My Great Chart");
const footer = ref("powered by Wijmo's FlexChart");
const xTitle = ref("country");
const yTitle = ref("values/units");
const legendPosition = ref("Left");
const customTitles = ref(true);
const customLegend = ref(true);
const reverseLegends = ref(false);
const palette = ref(getRandomPalette());
const theChart = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
}

function customTitleChange(input) {
    toggleClass(theChart.value.hostElement, "custom-titles", input.checked);
}

function customLegendChange(input) {
    toggleClass(theChart.value.hostElement, "custom-legend", input.checked);
}

function legendPositionChanged(combo) {
    legendPosition.value = combo.text;
}

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}

function headerChanged(combo) {
    header.value = combo.text;
}

function footerChanged(combo) {
    footer.value = combo.text;
}

function xTitleChanged(combo) {
    xTitle.value = combo.text;
}

function yTitleChanged(combo) {
    yTitle.value = combo.text;
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
    width: 150px;
    text-align: right;
}

/* custom color for all titles */
.custom-titles.wj-flexchart .wj-title {
    fill: #42357C;
}

/* custom size/weight for header */
.custom-titles.wj-flexchart .wj-header .wj-title {
    font-size: 120%;
    font-weight: bold;
}

/* custom size/weight for footer */
.custom-titles.wj-flexchart .wj-footer .wj-title {
    font-size: 90%;
    font-weight: bold;
}

/* custom style for axis-x/y titles */
.custom-titles.wj-flexchart .wj-axis-x .wj-title,
.custom-titles.wj-flexchart .wj-axis-y .wj-title {
    font-size: 75%;
    font-style: normal;
    opacity: .5;
}

.wj-flexchart .wj-legend .wj-label {
    opacity: .9;
    font-size: 80%;
}

/* custom color for legend box */
.custom-legend.wj-flexchart .wj-legend>rect {
    fill: #003000;
}

/* custom color for legend labels */
.custom-legend.wj-flexchart .wj-legend .wj-label {
    fill: white;
    font-style: italic;
}
</style>