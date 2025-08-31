<template>
    <div class="container-fluid">
        <wj-flex-chart :itemsSource="data" header="Device Temperature Monitor" chartType="Line" bindingX="x"
            :rendering="chartRendering">
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-series binding="y" name="Temperature"></wj-flex-chart-series>
            <wj-flex-chart-axis wjProperty="axisY" :min="0" :max="100" :majorGrid="false"
                title="Temperature(°C)"></wj-flex-chart-axis>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getData());

onMounted(function () {
    setInterval(() => {
        data.value = getData();
    }, 1000);
});

function chartRendering(s, e) {
    var xMin = s.axisX.actualMin.valueOf(),
        xMax = s.axisX.actualMax.valueOf(),
        yMin = s.axisY.actualMin,
        yMax = s.axisY.actualMax;
    if (isNaN(xMin) && isNaN(xMax)) {
        return;
    }
    drawAlarmZone(s, e.engine, xMin, 80, xMax, yMax, "alarm-zone");
    drawAlarmZone(s, e.engine, xMin, 50, xMax, 80, "warning-zone");
    drawAlarmZone(s, e.engine, xMin, yMin, xMax, 50, "safe-zone");
}

function drawAlarmZone(chart, engine, xMin, yMin, xMax, yMax, className) {
    var pt1 = chart.dataToPoint(xMin, yMin);
    var pt2 = chart.dataToPoint(xMax, yMax);
    engine.drawRect(Math.min(pt1.x, pt2.x), Math.min(pt1.y, pt2.y), Math.abs(pt2.x - pt1.x), Math.abs(pt2.y - pt1.y), className);
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}

.alarm-zone {
    fill: red;
    opacity: .15;
    stroke-width: 0;
}

.warning-zone {
    fill: orange;
    opacity: .15;
    stroke-width: 0;
}

.safe-zone {
    fill: green;
    opacity: .15;
    stroke-width: 0;
}
</style>