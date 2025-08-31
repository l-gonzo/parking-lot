<template>
    <div class="container-fluid">
        <wj-flex-chart header="Average Temperature of Tokyo" bindingX="month" :itemsSource="data" :palette="palette">
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-error-bar binding="temperature" :value="1" errorAmount="StandardError"
                :errorBarStyle="{ stroke: 'darkred', strokeWidth: 3 }">
            </wj-flex-chart-error-bar>
            <wj-flex-chart-animation></wj-flex-chart-animation>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import * as wjcChart from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>