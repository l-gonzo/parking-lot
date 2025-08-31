<template>
    <div class="container-fluid">
        <div id="output" :style="{ background: background }">
            Select a background for me!
        </div>

        <div class="form-group">
            <label for="theInputColor">Default:</label>
            <wj-input-color id="theInputColor" :placeholder="'Select the color'" :value="background"
                :valueChanged="onValueChanged" />
        </div>

        <p>
            You can customize the InputColor using the <b>colorPicker</b> property,
            which exposes the color picker drop-down:
        </p>

        <div class="form-check">
            <label for="showAlphaChannel">showAlphaChannel:</label>
            <input id="showAlphaChannel" type="checkbox" v-model="theInputColor.showAlphaChannel" />
        </div>
        <br>
        <div class="form-group">
            <label for="thePalette">palette:</label>
            <wj-combo-box id="thePalette" :itemsSource="palettes" :displayMemberPath="'name'"
                :selectedIndexChanged="changePalette" />
        </div>

        <div class="form-group">
            <label for="theInputColorCst">Custom:</label>
            <wj-input-color id="theInputColorCst" :value="background" :initialized="initColor"
                :valueChanged="onValueChanged" />
        </div>
    </div>
</template>

<script setup>
import { getPalettes } from "./data";
import { ref } from "vue";

const palettes = ref(getPalettes());
const background = ref("");
const theInputColor = ref({});

function initColor(color) {
    theInputColor.value = color;
}

function changePalette(palette) {
    theInputColor.value.colorPicker.palette = palette.selectedValue.colors;
}

function onValueChanged(s) {
    background.value = s.value;
}
</script>

<style>
#output {
    float: right;
    font-size: 12px;
    border: 1px solid grey;
    padding: 12px;
}

label {
    width: 200px;
    text-align: right;
    margin-right: 3px;
}

body {
    margin-bottom: 24pt;
}
</style>