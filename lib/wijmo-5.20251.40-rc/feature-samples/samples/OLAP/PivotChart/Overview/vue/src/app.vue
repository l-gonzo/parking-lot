<template>
    <div class="container-fluid">
        <wj-pivot-chart :items-source="ngChart" :show-title="true" show-legend="Auto"
            :initialized="initializePivotChart">
        </wj-pivot-chart>
        <label>
            Chart Type <wj-combo-box :items-source="chartTypes" :text-changed="onChartTypeChanged"></wj-combo-box>
        </label>
        <br />
        <label>
            Show Legend<wj-combo-box :items-source="showLegendOptions"
                :text-changed="onShowLegendOptionChanged"></wj-combo-box>
        </label>
        <br />
        <label>
            Show Chart Title <input id="chartTitle" type="checkbox" checked="checked" v-on:click="onChartTitleClick">
        </label>
        <div id="export" v-on:click="onExportClick">
            Export to
            <button class="btn btn-default">PNG</button>
            <button class="btn btn-default">JPEG</button>
            <button class="btn btn-default">SVG</button>
        </div>
    </div>
</template>

<script setup>
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import "@mescius/wijmo.chart.render";
import { ref } from "vue";

const ngChart = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer", "Type"], // by buyer and type
    }),
);
const chartTypes = ref("Column,Bar,Line,Area,Pie".split(","));
const showLegendOptions = ref("Auto,Always,Never".split(","));
const pivotChart = ref(null);

function initializePivotChart(pivotChartref) {
    pivotChart.value = pivotChartref;
    pivotChart.value.engine.fields.getField("Amount").format = "c0";
}

function onChartTypeChanged(combo) {
    pivotChart.value.chartType = wjcOlap.PivotChartType[combo.text];
}

function onShowLegendOptionChanged(combo) {
    pivotChart.value.showLegend = wjcOlap.LegendVisibility[combo.text];
}

function onChartTitleClick(e) {
    pivotChart.value.showTitle = e.target.checked;
}

function onExportClick(e) {
    if (e.target instanceof HTMLButtonElement) {
        pivotChart.value.saveImageToFile("FlexChart." + e.target.textContent.trim());
    }
}
</script>

<style>
.wj-pivotchart {
    margin: auto;
    max-width: 600px;
}

.wj-pivotchart .wj-flexchart {
    border: none;
    height: 300px;
}

body {
    margin-bottom: 48pt;
}
</style>