<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="labelPosition">Label Position: </label>
            <wj-combo-box :itemsSource="comboData" :textChanged="textChanged" text="Top"></wj-combo-box><br />
            <label for="linesAndBorders">Lines/Borders: </label>
            <input id="linesAndBorders" type="checkbox" v-on:click="lbClick" /><br />
            <label for="downloadsOnly">2016 Only: </label>
            <input id="downloadsOnly" type="checkbox" v-model="downloadsOnly" v-on:click="doClick" />
        </div>
        <div class="form-group">
            <wj-flex-chart :itemsSource="data" bindingX="country" tooltipContent="" header="Country GDP"
                :palette="palette" :initialized="chartInitialized">
                <wj-flex-chart-series binding="2014" name="2014"></wj-flex-chart-series>
                <wj-flex-chart-series binding="2015" name="2015"></wj-flex-chart-series>
                <wj-flex-chart-series binding="2016" name="2016"></wj-flex-chart-series>
                <wj-flex-chart-data-label content="{value:n0,,}T" position="Top"></wj-flex-chart-data-label>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { getData, getComboData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const comboData = ref(getComboData());
const palette = ref(getRandomPalette());
const downloadsOnly = ref(false);
const theChart = ref(null);

function chartInitialized(flex) {
    theChart.value = flex;
    flex.dataLabel.rendering.addHandler(function (_, e) {
        if (downloadsOnly.value && e.hitTestInfo.series.binding != "2016") {
            e.cancel = true; // labels only for the "downloads" series
        }
    }, this);
}

function textChanged(s) {
    if (theChart.value) {
        theChart.value.dataLabel.position = s.text;
    }
}

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}

function lbClick(cb) {
    let dl = theChart.value.dataLabel;
    dl.connectingLine = dl.border = cb.target.checked;
}

function doClick() {
    theChart.value.invalidate();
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