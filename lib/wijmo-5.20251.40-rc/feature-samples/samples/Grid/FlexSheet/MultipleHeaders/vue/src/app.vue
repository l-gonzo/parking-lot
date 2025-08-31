<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet :initialized="initializeFlexSheet">
            <wj-sheet :name="'unbound'" :rowCount="20" :columnCount="10"></wj-sheet>
        </wj-flex-sheet>
        <div class="row well well-lg">
            <div class="btn-group">
                <button type="button" class="btn btn-default" @click="addRowHeader">Add Row Header</button>
                <button type="button" class="btn btn-default" @click="removeRowHeader">Remove Row Header</button>
                <button type="button" class="btn btn-default" @click="addColumnHeader">Add Column Header</button>
                <button type="button" class="btn btn-default" @click="removeColumnHeader">Remove Column Header</button>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

const flex = ref(null);

function initializeFlexSheet(flexref) {
    flexref.deferUpdate(() => {
        for (let row = 0; row < flexref.rows.length; row++) {
            for (let col = 0; col < flexref.columns.length; col++) {
                flexref.setCellData(row, col, row + col);
            }
        }
    });
    flex.value = flexref;
}

function addRowHeader() {
    flex.value.rowHeaders.columns.push(new wjcGrid.Column());
}

function removeRowHeader() {
    let colCnt = flex.value.rowHeaders.columns.length;
    if (colCnt > 0) {
        flex.value.rowHeaders.columns.removeAt(colCnt - 1);
    }
}

function addColumnHeader() {
    flex.value.columnHeaders.rows.push(new wjcGrid.Row());
}

function removeColumnHeader() {
    let rowCnt = flex.value.columnHeaders.rows.length;
    if (rowCnt > 0) {
        flex.value.columnHeaders.rows.removeAt(rowCnt - 1);
    }
}
</script>

<style>
.container-fluid .wj-flexsheet {
    height: 400px;
    margin: 6px 0;
}
</style>