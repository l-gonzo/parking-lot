<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="lines">Lines: </label>
            <wj-combo-box :text="lines" :itemsSource="linesData" :textChanged="lineChanged"></wj-combo-box><br>
            <label for="interaction">Interaction: </label>
            <wj-combo-box :text="interaction" :itemsSource="interactionData"
                :textChanged="interactionChanged"></wj-combo-box>

            <wj-flex-chart chartType="Line" bindingX="date" tooltipContent="" :itemsSource="data"
                :initialized="initializeChart">
                <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
                <wj-flex-chart-series binding="value" name="Value"></wj-flex-chart-series>
                <wj-flex-chart-axis wjProperty="axisY" :majorGrid="false"></wj-flex-chart-axis>
                <wj-flex-chart-line-marker :lines="lines" :interaction="interaction" :isVisible="lmVisible"
                    :content="markerContent"></wj-flex-chart-line-marker>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import * as wjCore from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(getData());
const linesData = ref("None,Vertical,Horizontal,Both".split(","));
const interactionData = ref("None,Move,Drag".split(","));
const lines = ref("Both");
const interaction = ref("Move");
const lmVisible = ref(false);
const theChart = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
    // show the marker when the mouse is over the chart
    flex.addEventListener(flex.hostElement, "mouseenter", () => {
        lmVisible.value = true;
    });
    flex.addEventListener(flex.hostElement, "mouseleave", () => {
        lmVisible.value = false;
    });
}

function lineChanged(flex) {
    lines.value = flex.text;
}

function interactionChanged(flex) {
    interaction.value = flex.text;
}

function markerContent(ht) {
    return ht.item ? wjCore.format("The value on <b>{date:MMM d, yyyy}</b><br/>is <b>{value:c}</b>", ht.item) : "No items here...";
}
</script>

<style>
.wj-flexchart {
    height: 300px;
    margin: 10px 0;
}

.form-group .wj-flexchart .wj-chart-linemarker {
    background: transparent;
}

.wj-chart-linemarker-content {
    padding: 12px;
    margin: 6px;
    background: white;
    border-radius: 3px;
    box-shadow: 0 3px 6px rgba(0, 0, 0, 0.16), 0 3px 6px rgba(0, 0, 0, 0.23);
}

.wj-flexchart .wj-chart-linemarker .wj-chart-linemarker-hline,
.wj-flexchart .wj-chart-linemarker .wj-chart-linemarker-vline {
    height: 1px;
    width: 1px;
    opacity: .5;
    background: navy;
}

.wj-control {
    margin-bottom: 3px;
}

label {
    width: 120px;
    text-align: right;
}

body {
    margin-bottom: 24pt;
}
</style>