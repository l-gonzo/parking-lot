<template>
    <div class="container-fluid">
        <div id="output" :style="{ background: selectedColorValue }">
            Select a background for me!
        </div>

        <div class="form-check">
            <label for="showAlphaChannel" class="form-check-label">showAlphaChannel:</label>
            <input id="showAlphaChannel" class="form-check-input" type="checkbox"
                v-model="theColorPicker.showAlphaChannel">
        </div>
        <div class="form-check">
            <label for="showColorString" class="form-check-label">showColorString:</label>
            <input id="showColorString" class="form-check-input" type="checkbox"
                v-model="theColorPicker.showColorString">
        </div>
        <div class="form-check">
            <label for="thePalette">palette: </label>
            <wj-combo-box :initialized="initPalette" id="thePalette" :itemsSource="palettes" :displayMemberPath="'name'"
                :selectedIndexChanged="indexChanged">
            </wj-combo-box>
        </div>

        <wj-color-picker :initialized="initColorPicker" :palette="colors"
            :showAlphaChannel="theColorPicker.showAlphaChannel" :showColorString="theColorPicker.showColorString"
            :valueChanged="colorChanged"></wj-color-picker>
    </div>
</template>

<script setup>
import { getPalettes } from "./data";
import { ref } from "vue";

const theColorPicker = ref({
    showColorString: true,
    showAlphaChannel: true,
});
const colors = ref([]);
const selectedColorValue = ref("");
const palettes = ref(getPalettes());

function initColorPicker(colorPicker) {
    theColorPicker.value = colorPicker;
}

function initPalette(palette) {
    colors.value = palette.selectedItem.colors;
}

function indexChanged(sender, e) {
    colors.value = sender.selectedItem.colors;
}

function colorChanged(sender, e) {
    selectedColorValue.value = sender.value;
}
</script>

<style>
.container-fluid .wj-colorpicker {
    margin-bottom: 18px;
}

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