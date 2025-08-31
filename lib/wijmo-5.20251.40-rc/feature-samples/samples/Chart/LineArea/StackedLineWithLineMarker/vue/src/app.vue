<template>
    <div class="container-fluid">
        <wj-flex-chart :itemsSource="data" tooltipContent="" bindingX="year" :palette="palette" chartType="LineSymbols"
            stacking="Stacked" :initialized="onChartInitialized">
            <wj-flex-chart-legend position="Bottom"></wj-flex-chart-legend>
            <wj-flex-chart-axis wjProperty="axisY" title="Populations(in millions)"></wj-flex-chart-axis>
            <wj-flex-chart-series binding="africa" name="Africa"></wj-flex-chart-series>
            <wj-flex-chart-series binding="asia" name="Asia"></wj-flex-chart-series>
            <wj-flex-chart-series binding="europe" name="Europe"></wj-flex-chart-series>
            <wj-flex-chart-series binding="southAmerica" name="South America"></wj-flex-chart-series>
            <wj-flex-chart-series binding="northAmerica" name="North America"></wj-flex-chart-series>

            <wj-flex-chart-line-marker :isVisible="showMarker" lines="Both" interaction="Move"
                :content="getMarkerContent">
            </wj-flex-chart-line-marker>

            <wj-flex-chart-animation></wj-flex-chart-animation>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { isArray } from "@mescius/wijmo";
import * as wjChart from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const showMarker = ref(false);
const palette = ref(null);

function onChartInitialized(sender) {
    sender.hostElement.addEventListener("mouseenter", () => (showMarker.value = true));
    sender.hostElement.addEventListener("mouseleave", () => (showMarker.value = false));
}

function getMarkerContent(ht) {
    if (ht.item) {
        let s = `<b>Poplations(in millions)</b></br>Year: ${ht.item.year}`;
        for (let key in ht.item) {
            if (key !== "year") {
                s += `</br> ${key}: ${ht.item[key]}`;
            }
        }
        return s;
    } else {
        return "No items here...";
    }
}
</script>

<style>
body {
    margin-bottom: 24px;
}

.container-fluid .wj-flexchart .wj-chart-linemarker {
    background: transparent;
}

.container-fluid .wj-chart-linemarker-content {
    padding: 12px;
    margin: 6px;
    background: white;
    border-radius: 3px;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
}

.container-fluid .wj-flexchart .wj-chart-linemarker .wj-chart-linemarker-hline,
.container-fluid .wj-flexchart .wj-chart-linemarker .wj-chart-linemarker-vline {
    height: 1px;
    width: 1px;
    opacity: .5;
    background: navy;
}
</style>