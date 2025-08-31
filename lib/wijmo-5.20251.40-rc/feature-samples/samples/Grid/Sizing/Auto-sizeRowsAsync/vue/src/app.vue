<template>
    <main class="container-fluid">
        <button @click="asSyncClick()" class="btn btn-default">AutoSizeRows (synchronously)</button>
        <wj-flex-grid :autoGenerateColumns="false" :initialized="initialized" :loadedRows="loadedRows"
            :cellEditEnded="cellEditEnded" :scrollPositionChanged="scrollPositionChanged" :resizedColumn="resizedColumn"
            :itemsSource="data">
            <wj-flex-grid-column binding="id" header="ID" :minWidth="60" :isReadOnly="true" />
            <wj-flex-grid-column binding="countries" header="Countries" :width="150" :wordWrap="true" />
            <wj-flex-grid-column binding="sales" header="Sales" />
            <wj-flex-grid-column binding="expenses" header="Expenses" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const theGrid = ref(null);

function initialized(grid) {
    theGrid.value = grid;
    setTimeout(() => {
        autoSizeRowsAsync(grid);
    }, 50);
}

function loadedRows(grid) {
    autoSizeRowsAsync(grid);
}

function cellEditEnded(grid, e) {
    if (grid.columns[e.col].wordWrap) {
        autoSizeRowsAsync(grid, e.row);
    }
}

function scrollPositionChanged(grid, e) {
    var vr = grid.viewRange;
    for (var r = vr.topRow; r <= vr.bottomRow; r++) {
        if (grid.rows[r].height == null) {
            grid.autoSizeRows(r, r);
        }
    }
}

function resizedColumn(grid, e) {
    if (grid.columns[e.col].wordWrap) {
        autoSizeRowsAsync(grid);
    }
}

function asSyncClick() {
    var start = Date.now();
    theGrid.value.autoSizeRows();
    alert("AutoSized all rows in " + (Date.now() - start) + "ms");
}

function autoSizeRowsAsync(grid, rowIndex) {
    if (rowIndex != null) {
        grid.rows[rowIndex].height = null;
    } else {
        grid.rows.forEach((row) => (row.height = null));
    }
    grid.onScrollPositionChanged();
}
</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 300px;
    margin: 6px 0;
}
</style>