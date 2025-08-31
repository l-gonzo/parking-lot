<template>
    <div class="container-fluid">
        <div id="thePanel" v-bind:style="{ background: colorRef.toString() }"></div>

        <wj-linear-gauge id="red" :value="color.red" :initialized="initGauge" :valueChanged="updateColor">
        </wj-linear-gauge>

        <wj-linear-gauge id="green" :value="color.green" :initialized="initGauge" :valueChanged="updateColor">
        </wj-linear-gauge>

        <wj-linear-gauge id="blue" :value="color.blue" :initialized="initGauge" :valueChanged="updateColor">
        </wj-linear-gauge>
    </div>
</template>

<script setup>
import "src/app.css";
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

let theColor = new wijmo.Color("grey");

const colorRef = ref(theColor);
const color = ref({
    red: theColor.r,
    green: theColor.g,
    blue: theColor.b,
});

function updateColor(s, e) {
    let rgb = {
        red: "r",
        green: "g",
        blue: "b",
    };
    colorRef.value[rgb[s.hostElement.id]] = s.value;
}

function initGauge(s, e) {
    let g = s,
        color = s.hostElement.id;
    g.isReadOnly = false;
    g.thumbSize = 10;
    g.hasShadow = false;
    g.min = 0;
    g.max = 255;
    g.step = 5;
    g.showTicks = true;
    g.tickSpacing = 25;
    g.face.thickness = 0.2;
    g.pointer.thickness = 0.3;
    g.pointer.color = color;
    g.hostElement.style.color = color;
}
</script>

