<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-flex-chart chartType="Area" stacking="Stacked" bindingX="country" :itemsSource="data"
                :initialized="chartInitialized">
                <wj-flex-chart-series binding="expenses" name="Expenses"></wj-flex-chart-series>
                <wj-flex-chart-series binding="sales" name="Sales"></wj-flex-chart-series>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function chartInitialized(flex) {
    flex.series[0].style = { fill: "l(0, 0, 0, 1)#ff0000-#ff0000:1:0.5", stroke: "darkred", strokeWidth: 1 };
    flex.series[1].style = { fill: "l(0, 0, 0, 1)#00b050-#00b050:1:0.5", stroke: "darkgreen", strokeWidth: 1 };
    flex.invalidate();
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