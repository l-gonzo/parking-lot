<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-financial-chart :itemsSource="data" bindingX="date" chartType="Candlestick" :tooltipContent="tooltip"
                :rendered="render" :initialized="initializeChart">
                <wj-financial-chart-series binding="high,low,open,close" name="HLOC"></wj-financial-chart-series>
                <wj-financial-chart-series binding="volume" name="Volume"
                    chartType="Column"></wj-financial-chart-series>
                <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
                <wj-flex-chart-axis wjProperty="axisX" :axisLine="false" format="MM/dd/yy"></wj-flex-chart-axis>
                <wj-flex-chart-axis wjProperty="axisY" position="Right"></wj-flex-chart-axis>
            </wj-financial-chart>
            <wj-financial-chart id="rsChart" tooltipContent="" :itemsSource="data" bindingX="date" chartType="Area"
                :rendered="rsRender" :initialized="initializeRSChart">
                <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
                <wj-flex-chart-axis wjProperty="axisX" :labels="false"></wj-flex-chart-axis>
                <wj-flex-chart-axis wjProperty="axisY" :labels="false" :majorGrid="false"></wj-flex-chart-axis>
                <wj-financial-chart-series binding="close" name="Box Inc"></wj-financial-chart-series>
                <wj-flex-chart-range-selector :seamless="true" :rangeChanged="rangeChanged">
                </wj-flex-chart-range-selector>
            </wj-financial-chart>
        </div>
    </div>
</template>

<script setup>
import { getData, getAnnotations } from "./data";
import * as wjCore from "@mescius/wijmo";
import * as wjChart from "@mescius/wijmo.chart";
import * as wjAnnotation from "@mescius/wijmo.chart.annotation";
import { ref } from "vue";

const data = ref(getData());
const theChart = ref(null);
const al = ref(null);
const rsChart = ref(null);
var volYAxis = null;
const selector = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
    al.value = new wjAnnotation.AnnotationLayer(flex, getAnnotations());
}

function initializeRSChart(flex) {
    rsChart.value = flex;
}

function render() {
    if (!volYAxis) {
        var volSeries = theChart.value.series[1];
        volYAxis = new wjChart.Axis(0);
        volSeries.axisY = volYAxis;
        if (volSeries.getValues(0)) {
            volYAxis.max = Math.max.apply(null, volSeries.getValues(0)) * 8;
        }
    }
}

function rsRender() {
    let chart = rsChart.value;
    let rs = selector.value;
    // set range
    if (rs) {
        var range = findRange(chart.axisX.actualMin, chart.axisX.actualMax);
        rs.min = range.min;
        rs.max = range.max;
    }
}

function rangeChanged(rs) {
    if (!selector.value) {
        selector.value = rs;
    }
    let chart = theChart.value;
    // update main chart's x & y range
    chart.axisX.min = rs.min;
    chart.axisX.max = rs.max;
    let yRange = findYRange(data.value, rs.min, rs.max);
    chart.axisY.min = yRange.min;
    chart.axisY.max = yRange.max;
    chart.invalidate();
}

function findRange(min, max, percent) {
    var pctToShow = wjCore.isNumber(percent) && 0 < percent && percent < 1 ? percent : 0.2,
        range = {
            min: NaN,
            max: NaN,
        };

    if (wjCore.isDate(min) && wjCore.isDate(max)) {
        range.max = max.valueOf();
        range.min = (max.valueOf() - min.valueOf()) * (1 - pctToShow) + min.valueOf();
    } else if (wjCore.isNumber(min) && wjCore.isNumber(max)) {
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

        let v = item.date.valueOf();
        if (xmin > v || v > xmax) {
            continue;
        }

        if (ymax === null || item.close > ymax) {
            ymax = item.close;
        }
        if (ymin === null || item.close < ymin) {
            ymin = item.close;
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
    height: 100px;
}
</style>