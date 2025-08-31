<template>
  <div class="container-fluid">
    <wj-flex-chart
      bindingX="name"
      header="Average Climate Chart"
      :itemsSource="data"
      :initialized="initialized"
      :palette="[ 'rgb(253, 191, 111)', 'rgb(255, 127, 0)' , 'rgb(166, 206, 227)', 'rgb(31, 120, 180)' ]"
    >
      <wj-flex-chart-legend position="Bottom"> </wj-flex-chart-legend>
      <wj-flex-chart-axis
        wjProperty="axisY"
        title="Temperature (°F)"
      ></wj-flex-chart-axis>
      <wj-flex-chart-animation></wj-flex-chart-animation>
    </wj-flex-chart>
  </div>
</template>

<script setup>
import { FlexChart, Position, Axis } from "@mescius/wijmo.chart";
import { ColumnSeries } from "./ColumnSeries";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function initialized(chart) {
    let axisY2 = new Axis(Position.Right);
    axisY2.min = 0;
    axisY2.title = "Precipitation (inch)";

    chart.series.push(new ColumnSeries({ binding: "t", name: "Mean Temperature", width: 1, offset: 0.5 }));
    chart.series.push(new ColumnSeries({ binding: "t2023", name: "2023 Temperature", width: 0.6, offset: -0.3 }));

    chart.series.push(new ColumnSeries({ axisY: axisY2, binding: "p", name: "Mean Precipitation", width: 1, offset: 0.5 }));
    chart.series.push(new ColumnSeries({ axisY: axisY2, binding: "p2023", name: "2023 Precipitation", width: 0.6, offset: -0.3 }));
}
</script>

<style>
body {
    margin-bottom: 24px;
}
</style>