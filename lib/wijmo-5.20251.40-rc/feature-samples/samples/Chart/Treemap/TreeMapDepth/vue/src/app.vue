<template>
    <div class="container-fluid">
        <div class="form-group">
            <label>Max Depth</label>
            <wj-input-number :min="0" :max="4" :step="1" format="n0" :value="maxDepth"
                :valueChanged="maxDepthChanged"></wj-input-number>
        </div>
        <div class="form-group">
            <wj-tree-map binding="sales" bindingName="type" childItemsPath="items" labelContent="{name}"
                :itemsSource="data" :palette="palette" :maxDepth="maxDepth">
            </wj-tree-map>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray } from "@mescius/wijmo";
import { Palettes } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(getRandomPalette());
const maxDepth = ref(1);

function maxDepthChanged(s) {
    if (s.value >= s.min && s.value <= s.max) {
        maxDepth.value = s.value;
    }
}

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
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