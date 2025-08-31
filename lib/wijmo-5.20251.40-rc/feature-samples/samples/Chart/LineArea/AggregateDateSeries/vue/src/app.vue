<template>
    <div class="container-fluid">
        <div id="options">
            <wj-menu :header="'Aggregate'" :value="groupAggregate" :itemClicked="onMenuItemClick">
                <wj-menu-item :value="'None'">None</wj-menu-item>
                <wj-menu-item :value="'Sum'">Sum</wj-menu-item>
                <wj-menu-item :value="'Cnt'">Count</wj-menu-item>
                <wj-menu-item :value="'Avg'">Average</wj-menu-item>
                <wj-menu-item :value="'Max'">Max</wj-menu-item>
                <wj-menu-item :value="'Min'">Min</wj-menu-item>
                <wj-menu-item :value="'Rng'">Range</wj-menu-item>
                <wj-menu-item :value="'Std'">Std</wj-menu-item>
                <wj-menu-item :value="'StdPop'">StdPop</wj-menu-item>
                <wj-menu-item :value="'Var'">Var</wj-menu-item>
                <wj-menu-item :value="'VarPop'">VarPop</wj-menu-item>
            </wj-menu>
        </div>

        <wj-flex-chart :itemsSource="data" bindingX="date" chartType="LineSymbols" plotMargin="NaN 60 NaN 60"
            :tooltipContent="getTooltipContent" :palette="palette" :initialized="onChartInitialized">
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
        </wj-flex-chart>

        <wj-flex-chart class="chart-selector" :itemsSource="data" bindingX="date" chartType="Area" tooltipContent=""
            :palette="palette">
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-axis wjProperty="axisX" position="None"></wj-flex-chart-axis>
            <wj-flex-chart-axis wjProperty="axisY" position="None"></wj-flex-chart-axis>
            <wj-flex-chart-series binding="close"></wj-flex-chart-series>
            <wj-flex-chart-range-selector :seamless=true :rangeChanged="rangeChanged">
            </wj-flex-chart-range-selector>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import * as chart from "@mescius/wijmo.chart";
import * as interaction from "@mescius/wijmo.chart.interaction";
import { AggregateSeries } from "./aggregate-series";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getData());
const palette = ref(["rgba(55,90,127,1)", "rgba(0,188,140,1)", "rgba(52,152,219,1)", "rgba(243,156,18,1)", "rgba(231,76,60,1)", "rgba(143,97,179,1)", "rgba(176,135,37,1)", "rgba(74,73,73,1)", "rgba(0,0,0,1)"]);
const groupAggregate = ref("Sum");
const tooltipContent = ref("");
const series = ref(null);
const chartRef = ref(null);

onMounted(function () {
    series.value = new AggregateSeries();
    chartRef.value.beginUpdate();
    series.value.itemsSource = data.value;
    series.value.chartType = chart.ChartType.LineSymbols;
    series.value.binding = "close";
    series.value.bindingX = "date";
    series.value.groupAggregate = groupAggregate.value;
    series.value.autoGroupIntervals = ["DD", "WW", "MM", "YYYY"];
    series.value.autoInterval = true;
    chartRef.value.series.push(series.value);
    chartRef.value.endUpdate();
});

function onMenuItemClick(sender) {
    groupAggregate.value = sender.selectedValue;
    series.value.groupAggregate = groupAggregate.value;
}

function onChartInitialized(sender) {
    chartRef.value = sender;
}

function getTooltipContent(ht) {
    return ht && ht.x && ht.y ? `<b>Date:</b> ${wijmo.Globalize.formatDate(ht.x, "MM-dd-yyyy")}<br><b>Value:</b> ${ht.y.toFixed(2)}` : "";
}

function rangeChanged(sender) {
    chartRef.value.axisX.min = sender.min;
    chartRef.value.axisX.max = sender.max;
}
</script>

<style>
.container-fluid .wj-flexchart {
    height: 300px;
}

.container-fluid .wj-flexchart {
    margin: 10px 0;
}

.container-fluid .wj-flexchart .wj-chart-rangeselector-container .wj-chart-hrangeslider .wj-rangeslider-minhandle,
.container-fluid .wj-flexchart .wj-chart-rangeselector-container .wj-chart-hrangeslider .wj-rangeslider-maxhandle {
    height: 20px;
    width: 20px;
    border-radius: 50%;
    border: 1px solid hsla(0, 0%, 50.2%, 0.75);
    top: 0;
    bottom: 0;
    margin: auto;
    color: hsl(0, 0%, 50.2%);
    background: #d3d3d3;
    opacity: 1;
}

.container-fluid .wj-flexchart .wj-chart-rangeselector-container .wj-chart-hrangeslider .wj-rangeslider-minhandle:after,
.container-fluid .wj-flexchart .wj-chart-rangeselector-container .wj-chart-hrangeslider .wj-rangeslider-maxhandle:after {
    content: "‖";
    text-align: center;
    width: 100%;
    display: inline-block;
    position: absolute;
    margin: 0;
    top: 50%;
    transform: translateY(-55%);
    opacity: 0.75;
}

.container-fluid .chart-selector {
    height: 60px;
}

body {
    margin-bottom: 24pt;
}
</style>