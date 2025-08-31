<template>
    <div class="container-fluid">
        <wj-pivot-chart :items-source="ngChart" :show-title="true" show-legend="Auto"
            :initialized="initializePivotChart">
        </wj-pivot-chart>
        <label>
            Show Legend
            <wj-combo-box :items-source="showLegendOptions" :text-changed="onShowLegendOptionChanged">
            </wj-combo-box>
        </label>
    </div>
</template>

<script setup>
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref } from "vue";

const ngChart = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer", "Type"], // by buyer and type
    }),
);
const showLegendOptions = ref("Auto,Always,Never".split(","));
const pivotChart = ref(null);

function initializePivotChart(pivotChartref) {
    pivotChart.value = pivotChartref;
    pivotChart.value.engine.fields.getField("Amount").format = "c0";
}

function onShowLegendOptionChanged(combo) {
    pivotChart.value.showLegend = wjcOlap.LegendVisibility[combo.text];
}
</script>

<style>
.wj-pivotchart {
    margin: auto;
}

.wj-pivotchart .wj-flexchart {
    border: none;
    height: 300px;
}

body {
    margin-bottom: 48pt;
}
</style>