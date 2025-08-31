<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="neckWidth">Neck Width: </label>
            <wj-input-number :min=0 :max=1 :step=0.1 format="p0" :value=0.2
                :valueChanged="widthChanged"></wj-input-number>
        </div>

        <div class="form-group">
            <label for="neckHeight">Neck Height: </label>
            <wj-input-number :min=0 :max=1 :step=0.1 format="p0" :value=0.4
                :valueChanged="heightChanged"></wj-input-number>
        </div>

        <div class="form-group">
            <label for="neckStyle">Neck Style: </label>
            <wj-combo-box :textChanged="textChanged" :itemsSource="['Default', 'Rectangle']"></wj-combo-box>
        </div>

        <wj-flex-chart :itemsSource="data" bindingX="stage" chartType="Funnel" labelContent="{item.count}"
            :palette="palette" :initialized="chartInitialized">
            <wj-flex-chart-series binding="count" name="Sales Pipeline"></wj-flex-chart-series>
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
const theChart = ref(null);

function chartInitialized(sender) {
    theChart.value = sender;
    //
    theChart.value.options = {
        funnel: {
            neckWidth: 0.2,
            neckHeight: 0.4,
            type: "default",
        },
    };
}

function widthChanged(sender) {
    theChart.value.options.funnel.neckWidth = sender.value;
    theChart.value.refresh();
}

function heightChanged(sender) {
    theChart.value.options.funnel.neckHeight = sender.value;
    theChart.value.refresh();
}

function textChanged(sender) {
    theChart.value.options.funnel.type = sender.text.toLowerCase();
    theChart.value.refresh();
}
</script>

<style>
.container-fluid .wj-flexchart {
    height: 300px;
}

label {
    width: 100px;
    text-align: right;
}

body {
    margin-bottom: 24pt;
}
</style>