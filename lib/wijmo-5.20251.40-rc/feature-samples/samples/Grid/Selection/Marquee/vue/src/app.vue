<template>
    <main class="container-fluid">
        <label>
            Show Marquee
            <input v-model="showMarquee" @click="gridGetFocus" type="checkbox">
        </label>
        <br />
        <label>
            Custom Marquee
            <input @click="showCustomMarquee($event)" type="checkbox">
        </label>
        <br />
        <label>
            Highlight Active Cell
            <input @click="highlightActive($event)" type="checkbox">
        </label>
        <!-- the grid -->
        <wj-flex-grid :initialized="initGrid" :alternatingRowStep="0" :showMarquee="showMarquee"
            :showSelectedHeaders="'All'" :itemsSource="data">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const flex = ref(null);
const showMarquee = ref(true);

function initGrid(flexref) {
    flex.value = flexref;
}

function gridGetFocus() {
    flex.value.focus();
}

function showCustomMarquee(e) {
    wjcCore.toggleClass(flex.value.hostElement, "customMarquee", e.target.checked);
    flex.value.invalidate();
    flex.value.focus();
}

function highlightActive(e) {
    wjcCore.toggleClass(flex.value.hostElement, "highlightActive", e.target.checked);
    flex.value.focus();
}
</script>

<style>
.highlightActive .wj-cells .wj-cell:focus {
    background: rgba(255, 150, 30, .75) !important;
}

.customMarquee .wj-marquee {
    border: 8px solid rgba(255, 150, 30, .75);
    border-radius: 8px;
}

body {
    margin-bottom: 12px;
}
</style>