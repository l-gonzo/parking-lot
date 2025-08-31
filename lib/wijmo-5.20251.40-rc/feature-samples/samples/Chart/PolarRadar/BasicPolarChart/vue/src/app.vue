<template>
    <div class="container-fluid">
        <wj-flex-radar bindingX="longitude" :palette="palette" :initialized="initialized">
            <wj-flex-radar-axis wjProperty="axisY" :min="0" :max="100" :majorUnit="25"></wj-flex-radar-axis>
            <wj-flex-radar-series binding="latitude1"></wj-flex-radar-series>
            <wj-flex-radar-series binding="latitude2"></wj-flex-radar-series>
            <wj-flex-chart-animation easing="EaseInOutBounce" animationMode="Series"
                :duration="500"></wj-flex-chart-animation>
        </wj-flex-radar>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(getRandomPalette());

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    return Palettes[palettes[rand]];
}

function initialized(theChart) {
    setTimeout(function () {
        theChart.itemsSource = data.value;
    }, 200);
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