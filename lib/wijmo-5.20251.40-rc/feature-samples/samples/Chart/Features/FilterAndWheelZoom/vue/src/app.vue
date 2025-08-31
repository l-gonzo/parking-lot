<template>
    <div class="container-fluid">
        <div class="form-group">
            <p>
                <b>Filter: </b>
                <wj-input-date placeholder="Select Month" selectionMode="Month" format="MMMM yyyy" :isRequired="false"
                    :valueChanged="dateChanged" :min="min" :max="max" :initialized="inputInitialized">
                </wj-input-date>
                <button id="btnResetFilter" class="btn btn-default" v-on:click="resetFilter">Reset</button>
            </p>
            <p>
                <b>Zoom: </b>
                <button id="btnZoomIn" class="btn btn-default" v-on:click="applyZoom(0.9)">In</button>
                <button id="btnZoomOut" class="btn btn-default" v-on:click="applyZoom(1.1)">Out</button>
                <button id="btnResetZoom" class="btn btn-default" v-on:click="applyZoom(null)">Reset</button>
                <span>You can also zoom with ctrl+mouse wheel.</span>
            </p>
            <wj-flex-chart chartType="Candlestick" bindingX="date" :itemsSource="data" :palette="palette"
                :initialized="chartInitialized">
                <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
                <wj-flex-chart-series binding="high,low,open,close" name="Alphabet Inc"></wj-flex-chart-series>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { ref, onMounted } from "vue";

let d = getData(),
    minD = d[d.length - 1].date,
    maxD = d[0].date;

const data = ref(d);
const minDate = ref(minD);
const maxDate = ref(maxD);
const min = ref(new Date(minD.getFullYear(), minD.getMonth(), 1));
const max = ref(new Date(maxD.getFullYear(), maxD.getMonth() + 1, 0));
const palette = ref(getRandomPalette());
const theMonth = ref(null);
const theChart = ref(null);

onMounted(function () {
    theMonth.value.value = maxDate.value;
});

function inputInitialized(flex) {
    theMonth.value = flex;
}

function chartInitialized(flex) {
    theChart.value = flex;
    // zoom with the mouse wheel
    flex.hostElement.addEventListener("wheel", (e) => {
        if (e.ctrlKey) {
            let center = theChart.value.pointToData(e.clientX, e.clientY);
            applyZoom(e.deltaY > 0 ? 1.1 : 0.9, center);
            e.preventDefault();
        }
    });
}

function dateChanged(s) {
    // reset the chart zoom
    applyZoom(null);
    //
    // apply filter to chart data
    theChart.value.collectionView.filter = (item) => {
        if (theMonth.value.value == null) {
            return true; // no filter
        }
        //
        return item.date.getFullYear() == theMonth.value.value.getFullYear() && item.date.getMonth() == theMonth.value.value.getMonth();
    };
}

function resetFilter() {
    theMonth.value.value = null;
}

function applyZoom(factor, center) {
    let chart = theChart.value;
    applyZoomAxis(chart.axisX, factor, center ? center.x : null);
    applyZoomAxis(chart.axisY, factor, center ? center.y : null);
}

function applyZoomAxis(axis, factor, center) {
    if (!factor) {
        // reset
        axis.min = axis.max = null;
    } else {
        let min = (axis.min != null ? axis.min : axis.actualMin).valueOf(),
            max = (axis.max != null ? axis.max : axis.actualMax).valueOf();
        //
        if (center == null) {
            center = (min + max) / 2;
        }
        //
        axis.min = center - (center - min) * factor;
        axis.max = center + (max - center) * factor;
    }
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

.zoom-box {
    position: absolute;
    display: none;
    background-color: rgba(85, 85, 85, 0.05);
    border: 2px dashed #808080;
    pointer-events: none;
}

label {
    margin-right: 3px;
}
</style>