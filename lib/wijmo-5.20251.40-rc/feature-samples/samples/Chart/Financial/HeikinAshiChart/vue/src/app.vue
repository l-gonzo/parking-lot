<template>
    <div class="container-fluid">
        <!-- Symbol -->
        <label>Symbol</label>
        <wj-combo-box :itemsSource="symbols" displayMemberPath="name" selectedValuePath="symbol"
            :selectedValue="selectedSymbol" :selectedIndexChanged="selectedSymbolChanged">
        </wj-combo-box>
        <!-- FinancialChart -->
        <wj-financial-chart :itemsSource="data" bindingX="date" chartType="HeikinAshi" :tooltipContent="tooltip"
            :initialized="initializeChart">
            <wj-financial-chart-series binding="high,low,open,close" :name="selectedSymbol">
            </wj-financial-chart-series>
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
        </wj-financial-chart>

        <!-- Range Selector -->
        <wj-financial-chart :itemsSource="data" bindingX="date" chartType="HeikinAshi" style="height: 200px"
            tooltipContent="" :rendered="selectorChartRendered" :initialized="initializeSChart">
            <wj-flex-chart-axis wjProperty="axisY" :labels="false"></wj-flex-chart-axis>
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-financial-chart-series binding="high,low,open,close"></wj-financial-chart-series>
            <wj-flex-chart-range-selector :seamless="true" :rangeChanged="rangeChanged">
            </wj-flex-chart-range-selector>
        </wj-financial-chart>
    </div>
</template>

<script setup>
import { getData, getSymbols } from "./data";
import * as core from "@mescius/wijmo";
import * as wjChart from "@mescius/wijmo.chart";
import { ref, onMounted } from "vue";

const data = ref(getData("box"));
const symbols = ref(getSymbols());
const selectedSymbol = ref("box");
var theChart = null;
const selectorChart = ref(null);
const selector = ref(null);

onMounted(function () {
    setDataSource();
});

function initializeChart(flex) {
    theChart = flex;
}

function initializeSChart(flex) {
    selectorChart.value = flex;
}

function selectedSymbolChanged(combo) {
    selectedSymbol.value = combo.selectedValue;
    setDataSource();
}

function selectorChartRendered() {
    let rs = selector.value,
        rsChart = selectorChart.value;
    // set range
    if (rs) {
        var range = findRange(rsChart.axisX.actualMin, rsChart.axisX.actualMax);
        rs.min = range.min;
        rs.max = range.max;
    }
}

function tooltip(ht) {
    var date = ht.item && ht.item.date ? ht.item.date : null,
        content = "";

    if (core.isDate(date)) {
        date = core.Globalize.formatDate(date, "MM/dd/yy");
    }

    if (ht && ht.item) {
        content = "<b>" + ht.name + "</b><br/>" + "Date: " + date + "<br/>" + "Open: " + core.Globalize.format(ht.item.open, "n2") + "<br/>" + "High: " + core.Globalize.format(ht.item.high, "n2") + "<br/>" + "Low: " + core.Globalize.format(ht.item.low, "n2") + "<br/>" + "Close: " + core.Globalize.format(ht.item.close, "n2") + "<br/>" + "Volume: " + core.Globalize.format(ht.item.volume, "n0");
    }

    return content;
}

function rangeChanged(selectorref) {
    if (!selector.value) {
        selector.value = selectorref;
    }
    // find visible y-range
    let rs = selectorref;
    let yRange = findYRange(data.value, rs.min, rs.max);
    // update main chart's x & y range
    theChart.axisX.min = rs.min;
    theChart.axisX.max = rs.max;
    theChart.axisY.min = yRange.min;
    theChart.axisY.max = yRange.max;

    theChart.invalidate();
}

function setDataSource() {
    var symbol = selectedSymbol.value;
    data.value = getData(symbol);
}

function findRange(min, max, percent) {
    var pctToShow = core.isNumber(percent) && 0 < percent && percent < 1 ? percent : 0.2,
        range = {
            min: NaN,
            max: NaN,
        };

    if (core.isDate(min) && core.isDate(max)) {
        range.max = max.valueOf();
        range.min = (max.valueOf() - min.valueOf()) * (1 - pctToShow) + min.valueOf();
    } else if (core.isNumber(min) && core.isNumber(max)) {
        range.max = max;
        range.min = (max - min) * (1 - pctToShow) + min;
    }

    return range;
}

function findYRange(data, xmin, xmax) {
    var item,
        i,
        ymin = null,
        ymax = null;

    for (i = 0; i < data.length; i++) {
        item = data[i];

        if (xmin > i || i > xmax) {
            continue;
        }

        if (ymax === null || item.high > ymax) {
            ymax = item.high;
        }
        if (ymin === null || item.low < ymin) {
            ymin = item.low;
        }
    }

    return {
        min: ymin,
        max: ymax,
    };
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}

#rsChart {
    height: 150px;
}
</style>