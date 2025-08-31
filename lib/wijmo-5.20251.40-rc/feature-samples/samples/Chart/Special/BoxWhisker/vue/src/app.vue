<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="innerPoints">Show Inner Points:</label>
            <input id="innerPoints" type="checkbox" v-model="showInnerPoints" />

            <label for="outliers">Show Outliers:</label>
            <input id="outliers" type="checkbox" v-model="showOutliers" />
        </div>
        <div class="form-group">
            <label for="meanline">Show Mean Line:</label>
            <input id="meanline" type="checkbox" v-model="showMeanLine" />

            <label for="meanmarker">Show Mean Marker:</label>
            <input id="meanmarker" type="checkbox" v-model="showMeanMarker" />
        </div>
        <div class="form-group">
            <label for="rotated">Rotated:</label>
            <input id="rotated" type="checkbox" v-model="rotated" />

            <label for="btnRandomize">Randomize Data</label>
            <button id="btnRandomize" class="btn btn-default" @click="randomizeData">
                Go
            </button>
        </div>

        <wj-flex-chart bindingX="country" tooltipContent="{seriesName}: <b>{x}</b>" :itemsSource="data"
            :palette="palette" :rotated="rotated">
            <wj-flex-chart-box-whisker binding="sales" name="Sales" :groupWidth=0.7 :gapWidth=0.2
                :showMeanLine="showMeanLine" :showMeanMarker="showMeanMarker" :showInnerPoints="showInnerPoints"
                :showOutliers="showOutliers">
            </wj-flex-chart-box-whisker>
            <wj-flex-chart-box-whisker binding="expenses" name="Expenses" :groupWidth=0.7 :gapWidth=0.2
                :showMeanLine="showMeanLine" :showMeanMarker="showMeanMarker" :showInnerPoints="showInnerPoints"
                :showOutliers="showOutliers">
            </wj-flex-chart-box-whisker>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const rotated = ref(false);
const showMeanLine = ref(false);
const showMeanMarker = ref(false);
const showInnerPoints = ref(false);
const showOutliers = ref(false);
const palette = ref(
    (() => {
        // Get random palette
        let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
        let rand = Math.floor(Math.random() * palettes.length);
        //
        return Palettes[palettes[rand]];
    })(),
);

function randomizeData() {
    data.value = getData();
}
</script>

<style>
.container-fluid .wj-flexchart {
    height: 300px;
}

label {
    width: 160px;
    text-align: right;
}

body {
    margin-bottom: 24px;
}
</style>