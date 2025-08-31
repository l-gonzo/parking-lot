<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-flex-chart chartType="Scatter" :itemFormatter="itemFormatter">
                <wj-flex-chart-axis wjProperty="axisY" :axisLine="true"></wj-flex-chart-axis>
                <wj-flex-chart-series name="Series" :itemsSource="data" bindingX="x" binding="y"></wj-flex-chart-series>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData(120, -100, 24));

function itemFormatter(engine, hitTestInfo, defaultRenderer) {
    var ht = hitTestInfo;
    if (ht.x < 0) {
        engine.stroke = "red";
        engine.fill = "rgba(255,0,0,0.7)";
    }
    defaultRenderer();
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>