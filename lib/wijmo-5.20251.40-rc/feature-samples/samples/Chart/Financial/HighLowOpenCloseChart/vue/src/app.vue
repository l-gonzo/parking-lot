<template>
    <div class="container-fluid">
        <wj-flex-chart :itemsSource="data" bindingX="date" chartType="HighLowOpenClose" tooltipContent=""
            :initialized="initializeChart">
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-series binding="high,low,open,close" name="Box Inc"></wj-flex-chart-series>
            <wj-flex-chart-line-marker lines="Both" interaction="Move" :isVisible="lmVisible"
                :content="markerContent"></wj-flex-chart-line-marker>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { getData } from "./data";
import * as wjCore from "@mescius/wijmo";
import * as wjChart from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const lmVisible = ref(false);

function initializeChart(flex) {
    // show the marker when the mouse is over the chart
    flex.addEventListener(flex.hostElement, "mouseenter", () => {
        lmVisible.value = true;
    });
    flex.addEventListener(flex.hostElement, "mouseleave", () => {
        lmVisible.value = false;
    });
}

function markerContent(ht) {
    if (ht.item) {
        let s = `<b>Date</b>: ${wjCore.Globalize.formatDate(ht.item.date, "yyyy-MM-dd")}`;
        for (let key in ht.item) {
            if (key !== "date") {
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

label {
    margin-right: 3px;
}
</style>