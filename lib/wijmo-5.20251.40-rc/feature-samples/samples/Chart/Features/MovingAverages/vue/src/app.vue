<template>
    <div class="container-fluid">
        <div class="form-group">
            <label>MovingAverage Type: </label>
            <wj-combo-box :text="type" :itemsSource="typeData" :textChanged="typeChanged"></wj-combo-box>
            <label>Period: </label>
            <wj-input-number :value="period" :step="1" :min="2" :max="20"
                :valueChanged="periodChanged"></wj-input-number>
            <wj-flex-chart :itemsSource="data" bindingX="date" chartType="Line">
                <wj-flex-chart-axis wjProperty="axisY" :min="0"></wj-flex-chart-axis>
                <wj-flex-chart-series name="Sales" binding="sales"></wj-flex-chart-series>
                <wj-flex-chart-moving-average name="Moving Average" :itemsSource="data" binding="sales" :period="period"
                    :style="{ stroke: 'darkred', strokeWidth: 3 }" :type="type"></wj-flex-chart-moving-average>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const typeData = ref("Simple,Weighted,Exponential,Triangular".split(","));
const type = ref("Simple");
const period = ref(6);

function typeChanged(combo) {
    type.value = combo.text;
}

function periodChanged(input) {
    if (input.value < input.min || input.value > input.max) {
        return;
    }
    period.value = input.value;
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