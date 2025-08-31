<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="legendToggle">Legend Toggle: </label>
            <input id="legendToggle" type="checkbox" v-model="legendToggle">

            <wj-flex-chart :itemsSource="data" bindingX="country" :palette="palette" :legendToggle="legendToggle">
                <wj-flex-chart-series binding="2014" name="2014"></wj-flex-chart-series>
                <wj-flex-chart-series binding="2015" name="2015"></wj-flex-chart-series>
                <wj-flex-chart-series binding="2016" name="2016"></wj-flex-chart-series>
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
const legendToggle = ref(true);
const palette = ref(getRandomPalette());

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