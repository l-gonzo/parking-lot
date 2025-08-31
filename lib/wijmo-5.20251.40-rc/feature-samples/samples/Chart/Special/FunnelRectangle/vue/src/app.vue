<template>
    <div class="container-fluid">
        <wj-flex-chart :itemsSource="data" bindingX="stage" chartType="Funnel"
            :options="{ funnel: { type: 'rectangle' } }" labelContent="{item.count}" :palette="palette">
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
</script>

<style>
.container-fluid .wj-flexchart {
    height: 300px;
}

body {
    margin-bottom: 24pt;
}
</style>