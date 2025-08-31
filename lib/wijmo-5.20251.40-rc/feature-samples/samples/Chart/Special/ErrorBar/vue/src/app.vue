<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="chartType">Chart Type:</label>
            <wj-combo-box id="chartType" :itemsSource="chartTypes" :selectedIndexChanged="onChartTypeChanged">
            </wj-combo-box>
        </div>
        <div class="form-group">
            <label for="error">Error:</label>
            <wj-combo-box id="error" displayMemberPath="hdr" :itemsSource="comboData"
                :selectedIndexChanged="onErrorChanged">
            </wj-combo-box>
        </div>
        <div class="form-group">
            <label for="btnRandomize">Randomize Data</label>
            <button id="btnRandomize" class="btn btn-default" @click="randomizeData">
                Go
            </button>
        </div>

        <wj-flex-chart :itemsSource="data" bindingX="date" :chartType="chartType" :palette="palette">
            <wj-flex-chart-error-bar :binding="errorValue ? 'amount' : 'amount,errorPlus,errorMinus'"
                :errorBarStyle="{ stroke: 'darkred', strokeWidth: 3 }" :value="errorValue" :errorAmount="errorMode">
            </wj-flex-chart-error-bar>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { getData, getComboData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const comboData = ref(getComboData());
const chartTypes = ref(["Column", "Bar", "Scatter", "Line", "LineSymbols", "Area", "Spline", "SplineSymbols", "SplineArea"]);
const chartType = ref("Column");
const errorValue = ref(null);
const errorMode = ref("Custom");
const palette = ref(
    (() => {
        // Get random palette
        let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
        let rand = Math.floor(Math.random() * palettes.length);
        //
        return Palettes[palettes[rand]];
    })(),
);

function onChartTypeChanged(sender) {
    chartType.value = sender.selectedValue;
}

function onErrorChanged(sender) {
    errorValue.value = sender.selectedItem.value;
    errorMode.value = sender.selectedItem.mode;
}

function randomizeData() {
    data.value = getData();
}
</script>

<style>
.container-fluid .wj-flexchart {
    height: 250px;
    margin: 10px 0;
}

label {
    width: 150px;
    text-align: right;
}

body {
    margin-bottom: 24pt;
}
</style>