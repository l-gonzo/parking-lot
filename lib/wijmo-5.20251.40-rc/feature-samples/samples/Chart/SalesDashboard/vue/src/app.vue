<template>
    <div class="container-fluid">
        <div class="form-group">
            <div class="row">
                <wj-flex-chart header="2018 Annual Sales" bindingX="month" selectionMode="Point"
                    :initialized="initializeChart" :itemsSource="chartData" :selectionChanged="chartSelectionChanged">
                    <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
                    <wj-flex-chart-series binding="actual" name="Sales"></wj-flex-chart-series>
                </wj-flex-chart>
            </div>
            <div class="row">
                <div class="col">
                    <wj-flex-pie :header="pieHeader" bindingName="category" binding="actual" :itemsSource="pieData"
                        :labelContent="pieLabel" :initialized="initializePie">
                        <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
                    </wj-flex-pie>
                </div>
                <div class="col">
                    <ul class="bullets">
                        <li v-for="item in bulletsData">
                            <label>{{ item.category }}</label>
                            <wj-bullet-graph showText="Value" :target="item.target" :max="item.max" :good="item.good"
                                :bad="item.bad" :value="item.actual">
                            </wj-bullet-graph>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import { getSales } from "./data";
import * as wjCore from "@mescius/wijmo";
import * as wjChart from "@mescius/wijmo.chart";
import { ref } from "vue";

const theData = ref(getSales());
const chartData = ref(null);
const pieData = ref(null);
const bulletsData = ref(null);
const pieHeader = ref("2018 Product Sales");
const theChart = ref(null);
const thePie = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
    chartData.value = theData.value.month;
    pieData.value = theData.value.category;
    bulletsData.value = theData.value.category;
}

function initializePie(flex) {
    thePie.value = flex;
}

function pieLabel(ht) {
    return `${wjCore.Globalize.format(ht.value / (ht.chart._sum || ht.chart._sums[0]), "p2")}`;
}

function chartSelectionChanged() {
    var selIndex = theChart.value._selectionIndex;
    let data = theData.value;
    //
    if (selIndex == null || selIndex == -1) {
        pieData.value = data.category;
        pieHeader.value = "2018 Product Sales";
        bulletsData.value = data.category;
    } else {
        let d = data.month[selIndex];
        pieData.value = d.items;
        pieHeader.value = d.month + " Product Sales";
        bulletsData.value = d.items;
    }
}
</script>

<style>
body {
    margin-bottom: 24px;
    min-width: 40em;
    overflow: auto;
}

.wj-flexchart {
    border: none;
}

.col {
    float: left;
    width: 50%;
}

li {
    list-style-type: none;
}

.wj-gauge {
    margin: 17px 1em;
}

.wj-gauge svg {
    overflow: visible !important;
}
</style>