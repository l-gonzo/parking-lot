<template>
    <div class="container-fluid">
        <div class="form-group">
            <button id="btnUpdate" class="btn btn-default" @click="updateData">Update</button>
        </div>
        <wj-flex-chart :itemsSource="data" chartType="Column" binding="make" :palette="palette">
            <wj-flex-chart-axis wjProperty="axisY" format="n0" title="Sales (thousands)" :axisLine=true>
            </wj-flex-chart-axis>
            <wj-flex-chart-axis wjProperty="axisX" :labelAngle=-90></wj-flex-chart-axis>
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
            <wj-flex-chart-series binding="sales" name="Sales (thousands)"></wj-flex-chart-series>
            <wj-flex-chart-series binding="cumSales" name="Cumulative Sales" chartType="Line"
                :style="{ 'stroke': 'orange', 'strokeWidth': 4 }">
                <wj-flex-chart-axis wjProperty="axisY" position="Right" title="Cumulative Sales" format="p0" :min=0
                    :axisLine=true></wj-flex-chart-axis>
            </wj-flex-chart-series>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(
    (() => {
        // Get random palette
        let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
        let rand = Math.floor(Math.random() * palettes.length);
        //
        return Palettes[palettes[rand]];
    })(),
);

function updateData() {
    let view = data.value;
    //
    view.deferUpdate(() => {
        view.items.forEach((item) => {
            item.sales += (Math.random() - 0.5) * 0.5 * item.sales;
        });
    });
}
</script>

<style>
.container-fluid .wj-flexchart {
    margin: 0 auto;
    border: none;
}

body {
    margin-bottom: 24pt;
}
</style>