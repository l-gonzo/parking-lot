<template>
  <div class="container-fluid">
    <div class="form-group">
      <wj-flex-chart :itemsSource="data" bindingX="date" chartType="Candlestick" :initialized="initializeChart">
        <wj-flex-chart-series binding="high,low,open,close" name="Alphabet Inc" :symbolSize="4"></wj-flex-chart-series>
        <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
        <wj-flex-chart-axis wj-property="axisX" :axis-line="false" :rangeChanged="rangeChanged"></wj-flex-chart-axis>
        <wj-flex-chart-axis wj-property="axisY" :rangeChanged="rangeChanged"></wj-flex-chart-axis>
        <wj-flex-chart-gestures :initialized="initializeGestures" :mouseAction="mouseAction"
          :interactiveAxes="interactiveAxes"></wj-flex-chart-gestures>
      </wj-flex-chart>
      <wj-menu :value="mouseAction" :header="'Mouse Action'" :itemClicked="mouseActionChanged">
        <wj-menu-item value="Zoom">Zoom</wj-menu-item>
        <wj-menu-item value="Pan">Pan</wj-menu-item>
      </wj-menu>
      <wj-menu :value="interactiveAxes" :header="'Interactive Axes'" :itemClicked="interactiveAxesChanged">
        <wj-menu-item value="X">X</wj-menu-item>
        <wj-menu-item value="Y">Y</wj-menu-item>
        <wj-menu-item value="XY">XY</wj-menu-item>
      </wj-menu>
      <button id="btnReset" class="btn btn-default" v-on:click="reset" :disabled="!canReset">Reset Zoom</button>
    </div>
  </div>
</template>

<script setup>
import { getData } from "./data";
import * as wjCore from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(getData());
const mouseAction = ref("Zoom");
const interactiveAxes = ref("XY");
const canReset = ref(false);
const theChart = ref(null);
const chartGestures = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
}

function initializeGestures(gestures) {
    chartGestures.value = gestures;
    setTimeout(() => {
        chartGestures.value.posX = 0.5;
        chartGestures.value.posY = 0.5;
        chartGestures.value.scaleX = 0.5;
        chartGestures.value.scaleY = 0.5;
        setTimeout(() => (canReset.value = false), 100);
    }, 100);
}

function mouseActionChanged(menu) {
    if (!menu.selectedValue) {
        return;
    }
    mouseAction.value = menu.selectedValue;
}

function interactiveAxesChanged(menu) {
    if (!menu.selectedValue) {
        return;
    }
    interactiveAxes.value = menu.selectedValue;
}

function rangeChanged() {
    canReset.value = true;
}

function reset() {
    if (chartGestures.value) {
        chartGestures.value.reset();
    }
    setTimeout(() => (canReset.value = false), 100);
}
</script>

<style>
.container-fluid .wj-flexchart {
  height: 300px;
}

body {
  margin-bottom: 24px;
}
</style>