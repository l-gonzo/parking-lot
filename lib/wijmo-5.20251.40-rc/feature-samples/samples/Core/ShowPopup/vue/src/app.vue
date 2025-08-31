<template>
    <div class="container-fluid">
        <wj-flex-grid ref="theGrid" :itemsSource="data" :initialized="initializedFlexGrid" :formatItem='formatItem'>
        </wj-flex-grid>
        <div style="display:none">
            <wj-list-box ref="picker" class="column-picker" :itemsSource="columns" :checkedMemberPath="'visible'"
                :displayMemberPath="'header'" :lostFocus="hidePicker" :initialized="initializedListBox"></wj-list-box>
        </div>
        <button class="btn btn-default" @click="saveLayout">Save Layout</button>
        <button class="btn btn-default" @click="restoreLayout">Restore Layout</button>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import * as wjGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const columns = ref([]);
const grid = ref(null);
const listbox = ref(null);

function showPicker(e) {
    // show the column picker when the user clicks the top-left cell
    const ref = grid.value.hostElement.querySelector(".wj-topleft");
    wijmo.showPopup(listbox.value.hostElement, ref, false, true, false);
    listbox.value.focus();
    e.preventDefault();
}

function hidePicker() {
    wijmo.hidePopup(listbox.value.hostElement);
}

function saveLayout() {
    localStorage.setItem("myLayout", grid.value.columnLayout);
}

function restoreLayout() {
    let layout = localStorage.getItem("myLayout");
    if (layout) {
        grid.value.columnLayout = layout;
    }
}

function initializedFlexGrid(gridref) {
    grid.value = gridref;
    columns.value = grid.value.columns;
}

function initializedListBox(listboxref) {
    listbox.value = listboxref;
}

function formatItem(sender, e) {
    if (e.panel == sender.topLeftCells) {
        var span = document.createElement("span");
        span.className = "column-picker-icon glyphicon glyphicon-cog";
        span.addEventListener("mousedown", function (e) {
            showPicker(e);
        });
        e.cell.appendChild(span);
    }
}
</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 300px;
    margin: 10px 0;
}

.column-picker {
    columns: 3;
    padding: 12px;
    margin-left: 12px;
    margin-top: 26px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

.column-picker-icon {
    cursor: pointer;
    color: #ff8754;
    margin: 3px;
}

/* #372131 (Chrome) */
.column-picker .wj-listbox-item {
    break-inside: avoid;
}

body {
    margin-bottom: 20px;
}
</style>