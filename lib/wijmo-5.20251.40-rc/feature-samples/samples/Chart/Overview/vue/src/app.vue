<template>
  <div class="container-fluid">
    <div class="form-group">
      <wj-flex-chart :itemsSource="data" bindingX="date" chartType="Line" :legendToggle="true" :tooltipContent="tooltip"
        plotMargin="NaN 60 NaN 60" :palette="palette" :initialized="initializeChart">
        <wj-flex-chart-legend position="Bottom"></wj-flex-chart-legend>
        <wj-flex-chart-series binding="high" name="High"></wj-flex-chart-series>
        <wj-flex-chart-series binding="low" name="Low"></wj-flex-chart-series>
      </wj-flex-chart>
      <wj-flex-chart class="chart-selector" :itemsSource="data" bindingX="date" chartType="Area" tooltipContent=""
        :palette="palette" plotMargin="NaN 60 NaN 60">
        <wj-flex-chart-series binding="close"></wj-flex-chart-series>
        <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
        <wj-flex-chart-axis wjProperty="axisX" position="None"></wj-flex-chart-axis>
        <wj-flex-chart-axis wjProperty="axisY" position="None"></wj-flex-chart-axis>
        <wj-flex-chart-range-selector :seamless="true" :rangeChanged="rangeChanged">
        </wj-flex-chart-range-selector>
      </wj-flex-chart>
    </div>
  </div>
</template>

<script setup>
import { AggregateSeries } from "./AggregateSeries";
import { Aggregate, Globalize, httpRequest } from "@mescius/wijmo";
import { ChartType } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(null);
const aggSeries = ref(null);
const palette = ref(["rgba(3,62,118,1)", "rgba(135,192,72,1)", "rgba(89,130,44,1)"]);
const theChart = ref(null);

function initializeChart(flex) {
  theChart.value = flex;
  httpRequest("data/data.json", {
    success: (xhr) => {
      let data = JSON.parse(xhr.responseText);
      data.forEach((v) => (v.date = new Date(v.date)));
      setupChart(data);
    },
  });
}

function setupChart(dataref) {
  let series = new AggregateSeries();
  let chart = theChart.value;
  chart.beginUpdate();
  series.itemsSource = data.value = dataref;
  series.chartType = ChartType.Column;
  series.binding = "close";
  series.bindingX = "date";
  series.name = "Aggregate Avg";
  series.groupAggregate = Aggregate.Avg;
  series.autoGroupIntervals = ["YYYY"];
  series.autoInterval = true;
  series.itemFormatter = itemFormatter.value;
  chart.series.push(series);
  aggSeries.value = series;
  chart.axisX.min = data.value[0].date;
  chart.axisX.max = data.value[data.value.length - 1].date;
  chart.endUpdate();
}

function tooltip(ht) {
  if (!ht) {
    return "";
  } else if (ht.x && ht.y) {
    return "<b>Date:</b> " + Globalize.formatDate(ht.x, "MM-dd-yyyy") + "<br>" + "<b>Value:</b> " + ht.y.toFixed(2);
  }
}

function rangeChanged(sender) {
  let chart = theChart.value;
  chart.beginUpdate();
  chart.axisX.min = sender.min;
  chart.axisX.max = sender.max;
  if (aggSeries.value && aggSeries.value.autoGroupIntervals.length === 1) {
    aggSeries.value.autoGroupIntervals = ["WW", "MM", "YYYY"];
  }
  chart.endUpdate();
}

function itemFormatter(engine, hitTestInfo) {
  let ht = hitTestInfo;

  let s = ht.series,
    len = s.getValues(0).length,
    vLen = s._values.length,
    c = ht.chart,
    ax = c.axisX,
    dx = (c._dataInfo.dx * vLen) / len,
    pt = ht.point,
    y = c.axisY.convert(c.axisY.actualMin),
    x = Math.abs(ax.convert(dx) - ax.convert(0));

  engine.drawRect(pt.x - x / 2, pt.y, x, y - pt.y, null, s.symbolStyle);
}
</script>

<style>
.wj-flexchart {
  height: 300px;
  margin: 10px 0;
}

.wj-flexchart .wj-chart-rangeselector-container .wj-chart-hrangeslider .wj-rangeslider-minhandle,
.wj-flexchart .wj-chart-rangeselector-container .wj-chart-hrangeslider .wj-rangeslider-maxhandle {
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

.wj-flexchart .wj-chart-rangeselector-container .wj-chart-hrangeslider .wj-rangeslider-minhandle:after,
.wj-flexchart .wj-chart-rangeselector-container .wj-chart-hrangeslider .wj-rangeslider-maxhandle:after {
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

.chart-selector.wj-flexchart {
  height: 60px;
}

body {
  margin-bottom: 24pt;
}
</style>