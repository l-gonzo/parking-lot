<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-menu :header="'Type'" :value="type" :itemClicked="menuItemClicked">
                <wj-menu-item :value="'Squarified'">Squarified</wj-menu-item>
                <wj-menu-item :value="'Horizontal'">Horizontal</wj-menu-item>
                <wj-menu-item :value="'Vertical'">Vertical</wj-menu-item>
            </wj-menu>
            <wj-tree-map binding="sales" :bindingName="['category', 'subCategory']" :itemsSource="data" :type="type"
                labelContent="{name}" :palette="palette">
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
const type = ref("Squarified");

function menuItemClicked(menu) {
    type.value = menu.selectedValue;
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