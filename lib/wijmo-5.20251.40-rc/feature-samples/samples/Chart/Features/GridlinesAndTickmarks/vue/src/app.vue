<template>
    <div class="container-fluid">
        <div class="form-group">
            <h4>
                Gridlines
            </h4>
            <div class="row">
                <div class="col-xs-4">
                    <label>
                        <input id="customGridlines" type="checkbox" checked="checked" v-on:change="customGridLine">
                        Custom CSS
                    </label><br />
                    <label>
                        <input id="customUnits" type="checkbox" checked="checked" v-on:change="customUnits">
                        Custom Units
                    </label>
                </div>
                <div class="col-xs-4">
                    <label>
                        <input id="x-major" type="checkbox" checked="checked" v-on:change="toggleXMajor">
                        X Major
                    </label><br />
                    <label>
                        <input id="x-minor" type="checkbox" checked="checked" v-on:change="toggleXMinor">
                        X Minor
                    </label>
                </div>
                <div class="col-xs-4">
                    <label>
                        <input id="y-major" type="checkbox" checked="checked" v-on:change="toggleYMajor">
                        Y Major
                    </label><br />
                    <label>
                        <input id="y-minor" type="checkbox" checked="checked" v-on:change="toggleYMinor">
                        Y Minor
                    </label>
                </div>
            </div>
        </div>
        <div class="form-group">
            <wj-flex-chart class="custom-gridlines" :itemsSource="data" bindingX="date" chartType="Candlestick"
                :palette="palette" :initialized="chartInitialized">
                <wj-flex-chart-series binding="high,low,open,close" name="Alphabet Inc"></wj-flex-chart-series>
                <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
                <wj-flex-chart-axis wjProperty="axisX" format="MMM dd" :majorGrid="true" majorTickMarks="Cross"
                    :axisLine="true" :majorUnit="7" :minorGrid="true" minorTickMarks="None"
                    :minorUnit="1"></wj-flex-chart-axis>
                <wj-flex-chart-axis :min="790" :max="860" wjProperty="axisY" format="c0" :majorGrid="true"
                    majorTickMarks="Cross" :majorUnit="20" :minorGrid="true" :axisLine="true" minorTickMarks="None"
                    :minorUnit="5"></wj-flex-chart-axis>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray, toggleClass } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(getRandomPalette());
const theChart = ref(null);

function chartInitialized(flex) {
    theChart.value = flex;
}

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}

function customGridLine(e) {
    toggleClass(theChart.value.hostElement, "custom-gridlines", e.target.checked);
}

function customUnits(e) {
    let chart = theChart.value;
    if (e.target.checked) {
        chart.axisX.majorUnit = 7;
        chart.axisX.minorUnit = 1;
        chart.axisY.majorUnit = 20;
        chart.axisY.minorUnit = 5;
    } else {
        chart.axisX.majorUnit = null;
        chart.axisX.minorUnit = null;
        chart.axisY.majorUnit = null;
        chart.axisY.minorUnit = null;
    }
}

function toggleXMajor(e) {
    theChart.value.axisX.majorGrid = e.target.checked;
}

function toggleXMinor(e) {
    theChart.value.axisX.minorGrid = e.target.checked;
}

function toggleYMajor(e) {
    theChart.value.axisY.majorGrid = e.target.checked;
}

function toggleYMinor(e) {
    theChart.value.axisY.minorGrid = e.target.checked;
}
</script>

<style>
.wj-flexchart {
    height: 300px;
}

.custom-gridlines.wj-flexchart .wj-axis-x .wj-tick,
.custom-gridlines.wj-flexchart .wj-axis-y .wj-tick {
    stroke: darkgreen;
}

.custom-gridlines.wj-flexchart .wj-axis-x .wj-gridline,
.custom-gridlines.wj-flexchart .wj-axis-y .wj-gridline {
    opacity: .25;
    stroke: darkgreen;
    stroke-width: 1px;
}

.custom-gridlines.wj-flexchart .wj-axis-x .wj-gridline-minor,
.custom-gridlines.wj-flexchart .wj-axis-y .wj-gridline-minor {
    opacity: .25;
    stroke: darkgreen;
    stroke-dasharray: 0;
    stroke-width: .25px;
}

.wj-control {
    margin-bottom: 6px;
}

body {
    margin-bottom: 24pt;
}
</style>