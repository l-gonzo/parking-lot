<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="fitType">Trendline Type: </label>
            <wj-combo-box :isRequired="false" placeholder="None" :itemsSource="comboData" :textChanged="textChanged"
                :initialized="initializeCombo"></wj-combo-box><br />
            <label for="order">Order: </label>
            <wj-input-number :step="1" :min="1" :max="6" :value="order" :valueChanged="orderChanged"
                :initialized="initializeInput"></wj-input-number><br />
            <label>Equation: </label>
            <div id="equation" class="equation"></div><br />
            <label for="btnRandomize">Randomize Data</label>
            <button id="btnRandomize" class="btn btn-default" v-on:click="randomData">
                Go
            </button>

            <wj-flex-chart :itemsSource="data" chartType="Scatter" bindingX="x" :initialized="initializeChart">
                <wj-flex-chart-axis wjProperty="axisY" :axisLine="true"></wj-flex-chart-axis>
                <wj-flex-chart-series name="Raw Data" binding="y"></wj-flex-chart-series>
                <wj-flex-chart-trend-line binding="y" :order="order" :minX="trendlineMinX" :maxX="trendlineMaxX"
                    :style="{ stroke: 'darkred', strokeWidth: 3 }" :visibility="'Hidden'"></wj-flex-chart-trend-line>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import * as wjChart from "@mescius/wijmo.chart";
import { ref, onMounted } from "vue";

const data = ref(getData());
const comboData = ref("Linear,Exponential,Logarithmic,Power,Fourier,Polynomial,MinX,MinY,MaxX,MaxY,AverageX,AverageY".split(","));
const order = ref(2);
const trendlineMinX = ref(0);
const trendlineMaxX = ref(0);
const eqEle = ref(null);
const combo = ref(null);
const orderIpt = ref(null);
const theChart = ref(null);
const trendLine = ref(null);

onMounted(function () {
    eqEle.value = document.querySelector("#equation");
    reset(combo.value.selectedValue);
});

function initializeInput(flex) {
    orderIpt.value = flex;
}

function initializeCombo(flex) {
    combo.value = flex;
}

function initializeChart(flex) {
    theChart.value = flex;
    trendLine.value = flex.series[1];
    updateTrendLineRange();
}

function orderChanged(s) {
    if (s.value >= s.min && s.value <= s.max) {
        order.value = s.value;
        updateTrendLineRange();
        showEquation();
    }
}

function updateTrendLineRange() {
    if (!theChart.value) return;
    let data = theChart.value.itemsSource;
    let xValues = data.map((item) => item.x);
    let minX = Math.min(...xValues);
    let maxX = Math.max(...xValues);

    let range = maxX - minX;
    trendlineMinX.value = minX - range * 0.1; // 10% of range below minX
    trendlineMaxX.value = maxX + range * 0.3; // 30% of range above maxX
}

function showEquation() {
    if (eqEle.value) {
        eqEle.value.innerHTML = "";
        setTimeout(() => (eqEle.value.innerHTML = trendLine.value.getEquation()), 100);
    }
}

function randomData() {
    data.value = getData();
    updateTrendLineRange();
    showEquation();
}

function textChanged(s) {
    reset(s.text);
}

function reset(text) {
    let trndLine = trendLine.value;
    if (!trndLine) {
        return;
    }
    trndLine.name = text;
    if (text) {
        // show trendline
        trndLine.fitType = text;
        trndLine.visibility = wjChart.SeriesVisibility.Visible;
    } else {
        // hide trendline
        trndLine.visibility = wjChart.SeriesVisibility.Hidden;
    }
    switch (text) { // enable/disable order input
        case "Polynomial":
        case "Fourier":
            orderIpt.value.isDisabled = false;
            break;
        default:
            orderIpt.value.isDisabled = true;
            break;
    }
    updateTrendLineRange();
    showEquation();
}
</script>

<style>
.wj-flexchart {
    height: 250px;
    margin: 10px 0;
}

.wj-control {
    margin-bottom: 3px;
}

label {
    width: 120px;
    text-align: right;
}

.equation {
    display: inline-block;
    font-style: italic;
    font-size: 80%;
}

.wj-combobox,
.wj-inputnumber {
    width: 120px;
    margin-right: 12px;
}

body {
    margin-bottom: 24pt;
}
</style>