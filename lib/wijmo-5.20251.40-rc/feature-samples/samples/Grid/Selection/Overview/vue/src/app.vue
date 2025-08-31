<template>
    <main class="container-fluid">
        <label>selectionMode <span id="selectionMode"></span>
            <wj-combo-box :initialized="initCombo" :itemsSource="comboBoxData" :text="'CellRange'"
                :textChanged="onTextChanged"></wj-combo-box>
        </label>

        <wj-flex-grid :alternatingRowStep="0" :itemsSource="data" :initialized="initializeGrid"
            :selectionChanged="onSelectionChanged"></wj-flex-grid>

        <p>
            Current selection: <span id="currSel">{{ currentSelection }}</span>.
        </p>
        <div>
            <button class="btn btn-default" @click="onSelectClick">Select the first four cells</button>
            <button class="btn btn-default" @click="onListSelectClick">Select rows 0, 2, and 4</button>
        </div>
    </main>
</template>

<script setup>
import * as wjGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const comboBoxData = ref("None,Cell,CellRange,Row,RowRange,ListBox".split(","));
const currentSelection = ref(null);
const flexGrid = ref(null);
const selectionMode = ref(null);

function initCombo(combo) {
    selectionMode.value = combo;
}

function initializeGrid(flexGridref) {
    flexGrid.value = flexGridref;
    flexGrid.value.onSelectionChanged(null);
}

function onTextChanged() {
    flexGrid.value.selectionMode = wijmo.asEnum(selectionMode.value.selectedIndex, wjGrid.SelectionMode);
}

function onSelectionChanged() {
    currentSelection.value = wijmo.format("({row},{col})-({row2},{col2})", flexGrid.value.selection);
}

function onRefreshClick() {
    flexGrid.value.collectionView.refresh();
}

function onSelectClick() {
    selectionMode.value.text = "CellRange";
    flexGrid.value.selection = new wjGrid.CellRange(0, 0, 1, 1);
}

function onListSelectClick() {
    selectionMode.value.text = "ListBox";
    flexGrid.value.select(0, 0);
    [0, 2, 4].forEach((index) => {
        flexGrid.value.rows[index].isSelected = true;
    });
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin: 10px;
}

#currSel {
    font-weight: bold;
}

body {
    margin-bottom: 12px;
}
</style>