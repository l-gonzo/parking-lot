<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-flex-chart bindingX="country" :itemsSource="data" :palette="palette" :tooltipContent="tooltipContent">
                <wj-flex-chart-legend position="Bottom"></wj-flex-chart-legend>
                <wj-flex-chart-series binding="sales" name="Sales"></wj-flex-chart-series>
                <wj-flex-chart-series binding="downloads" name="Downloads"></wj-flex-chart-series>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(getRandomPalette());

function tooltipContent(hti) {
    let item = hti.item;
    return `<b>Country: </b>${item.country} <img src="resources/${item.country}.png" /></br>downloads: ${item.downloads}</br>sales: ${item.sales}`;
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