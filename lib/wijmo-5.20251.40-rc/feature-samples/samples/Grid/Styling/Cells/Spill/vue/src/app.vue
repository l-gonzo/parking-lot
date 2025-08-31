<template>
    <main class="container-fluid">
        <wj-flex-grid showSelectedHeaders="All" :alternatingRowStep="0" :anchorCursor="true" :showMarquee="true"
            :itemsSource="data" :formatItem="formatItem" />
    </main>
</template>

<script setup>
import { toggleClass } from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function formatItem(s, e) {
    if (e.panel == s.cells) {
        let spill = e.col < s.columns.length - 1 && e.cell.innerHTML && !s.getCellData(e.row, e.col + 1);
        toggleClass(e.cell, "spill", spill);
    }
}
</script>

<style>
@import "./node_modules/@mescius/wijmo.styles/wijmo.css";

.wj-flexgrid {
    max-height: 300px;
}

.wj-cell.spill {
    overflow: visible;
    z-index: 1 !important;
    /* render over empty cells */
}

.wj-cell[aria-selected=true]:not(.wj-state-active, .spill) {
    z-index: 1 !important;
    /* render editable cells */
}

.wj-flexgrid .wj-marquee,
.wj-flexgrid .wj-colheaders,
.wj-flexgrid .wj-rowheaders,
.wj-flexgrid .wj-topleft {
    z-index: 2 !important;
    /* render over spill cells */
}

.wj-flexgrid .wj-cells .wj-row .wj-cell.wj-state-selected,
.wj-flexgrid .wj-cells .wj-row .wj-cell.wj-state-multi-selected {
    color: #000;
}
</style>