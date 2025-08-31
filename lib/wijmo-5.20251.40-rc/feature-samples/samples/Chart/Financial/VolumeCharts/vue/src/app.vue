<template>
    <div class="container-fluid">
        <wj-financial-chart id="volChart" :initialized="initChart" :itemsSource="data" bindingX="date"
            chartType="ColumnVolume" :tooltipContent="tooltip">
            <wj-financial-chart-series binding="close,volume" name="Column Volume"
                chartType="ColumnVolume"></wj-financial-chart-series>
            <wj-financial-chart-series binding="high,low,open,close,volume" name="Equi Volume" chartType="EquiVolume">
                <wj-flex-chart-axis wjProperty="axisY" position="Left"></wj-flex-chart-axis>
            </wj-financial-chart-series>
            <wj-financial-chart-series binding="high,low,open,close,volume" name="Candle Volume"
                chartType="CandleVolume">
                <wj-flex-chart-axis wjProperty="axisY" position="Left"></wj-flex-chart-axis>
            </wj-financial-chart-series>
            <wj-financial-chart-series binding="high,low,open,close,volume" name="Arms CandleVolume"
                chartType="ArmsCandleVolume">
                <wj-flex-chart-axis wjProperty="axisY" position="Left"></wj-flex-chart-axis>
            </wj-financial-chart-series>
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-plot-area :row="0" :height="100"></wj-flex-chart-plot-area>
            <wj-flex-chart-plot-area :row="1" :height="100"></wj-flex-chart-plot-area>
            <wj-flex-chart-plot-area :row="2" :height="100"></wj-flex-chart-plot-area>
            <wj-flex-chart-plot-area :row="3" :height="100"></wj-flex-chart-plot-area>
        </wj-financial-chart>
        <wj-financial-chart :initialized="initRSChart" id="rsChart" :itemsSource="data" bindingX="date"
            chartType="ColumnVolume" tooltipContent="" :rendered="rsRendered">
            <wj-financial-chart-series binding="close,volume" name="Box Inc"
                chartType="ColumnVolume"></wj-financial-chart-series>
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-axis wjProperty="axisX" :labels="false"></wj-flex-chart-axis>
            <wj-flex-chart-axis wjProperty="axisY" :labels="false" :majorGrid="false"></wj-flex-chart-axis>
            <wj-flex-chart-range-selector :seamless="true" :rangeChanged="rangeChanged" :initialized="initSelector">
            </wj-flex-chart-range-selector>
        </wj-financial-chart>
    </div>
</template>

<script setup>
import { getData } from "./data";
import * as core from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(getData());
const theChart = ref(null);
const axisY1 = ref(null);
const axisY2 = ref(null);
const axisY3 = ref(null);
const rsChart = ref(null);
const selector = ref(null);

function initChart(flex) {
    theChart.value = flex;
    let ser = flex.series[1];
    axisY1.value = ser.axisY;
    axisY1.value.plotArea = flex.plotAreas[1];
    ser = flex.series[2];
    axisY2.value = ser.axisY;
    axisY2.value.plotArea = flex.plotAreas[2];
    ser = flex.series[3];
    axisY3.value = ser.axisY;
    axisY3.value.plotArea = flex.plotAreas[3];
}

function initRSChart(flex) {
    rsChart.value = flex;
}

function initSelector(sel) {
    selector.value = sel;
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

function rsRendered() {
    let rs = selector.value;
    // set range
    if (rs) {
        var range = findRange(rsChart.value.axisX.actualMin, rsChart.value.axisX.actualMax);
        rs.min = range.min;
        rs.max = range.max;
    }
}

function rangeChanged(rs) {
    if (selector.value) {
        selector.value = rs;
    }
    let chart = theChart.value;
    // find visible y-range
    var yRange = findYRange(data.value, rs.min, rs.max);
    // update main chart's x & y range
    chart.axisX.min = rs.min;
    chart.axisX.max = rs.max;
    [chart.axisY, axisY1.value, axisY2.value, axisY3.value].forEach((axis) => {
        axis.min = yRange.min;
        axis.max = yRange.max;
    });

    chart.invalidate();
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
    //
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

#volChart {
    height: 500px;
}

#rsChart {
    height: 100px;
}
</style>