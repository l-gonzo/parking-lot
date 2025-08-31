<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-menu :value="selectionMode" :header="'Selection Mode'" :itemClicked="selectionModeChanged">
                <wj-menu-item value="Point">Point</wj-menu-item>
                <wj-menu-item value="Series">Series</wj-menu-item>
                <wj-menu-item value="None">None</wj-menu-item>
            </wj-menu>
            <wj-flex-chart header="Country GDP" bindingX="country" :selectionMode="selectionMode" :itemsSource="data"
                :palette="palette">
                <wj-flex-chart-legend position="Bottom"></wj-flex-chart-legend>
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
const palette = ref(getRandomPalette());
const selectionMode = ref("Point");

function selectionModeChanged(menu) {
    if (!menu.selectedValue) {
        return;
    }
    selectionMode.value = menu.selectedValue;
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