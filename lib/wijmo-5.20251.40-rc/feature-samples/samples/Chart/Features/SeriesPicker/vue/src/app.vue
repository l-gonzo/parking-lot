<template>
    <div class="container-fluid">
        <div class="form-group">
            <div style="position:relative">
                <wj-flex-chart :itemsSource="data" bindingX="country" :palette="palette"
                    :initialized="initializeChart"></wj-flex-chart>
                <div id="pickerButton" v-on:click="pickerClick">
                    <span class="column-picker-icon glyphicon glyphicon-cog"></span>
                </div>
            </div>
            <div style="display:none">
                <wj-list-box :initialized="initializeLB" :itemsSource="lbData" checkedMemberPath="visible"
                    displayMemberPath="name" :lostFocus="lostFocus"
                    :checkedItemsChanged="checkedItemsChanged"></wj-list-box>
            </div>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray, isNumber, toHeaderCase, showPopup, hidePopup } from "@mescius/wijmo";
import { Palettes, Series, SeriesVisibility } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(getRandomPalette());
const lbData = ref(null);
const theChart = ref(null);
const theSeriesPicker = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
    // auto-generate series
    let item = data.value[0];
    for (let k in item) {
        if (isNumber(item[k])) {
            let series = new Series();
            series.binding = k;
            series.name = toHeaderCase(k);
            series["visible"] = true; // add 'visible' property for binding
            theChart.value.series.push(series);
        }
    }
    lbData.value = flex.series;
}

function initializeLB(flex) {
    theSeriesPicker.value = flex;
}

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}

function pickerClick(e) {
    showPopup(theSeriesPicker.value.hostElement, e.target, false, true, false);
    theSeriesPicker.value.focus();
    e.preventDefault();
}

function lostFocus() {
    hidePopup(theSeriesPicker.value.hostElement);
}

function checkedItemsChanged(s) {
    // map extra 'visible' property to 'Series.visibility' values
    theChart.value.series.forEach((series) => {
        series.visibility = s.checkedItems.indexOf(series) > -1 ? SeriesVisibility.Visible : SeriesVisibility.Hidden;
    });
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}

.series-picker {
    columns: 2;
    padding: 12px;
    margin-left: 12px;
    margin-top: 26px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

#pickerButton {
    cursor: pointer;
    color: #FF8754;
    padding: 6px;
    position: absolute;
    left: 0;
    top: 0
}
</style>