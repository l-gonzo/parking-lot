<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet id="sample-sheet" :initialized="initializeFlexSheet">
            <wj-sheet :name="'unbound'" :rowCount="20" :columnCount="10"></wj-sheet>
        </wj-flex-sheet>
        <button @click="mergeCells()" type="button" class="btn btn-default">{{ mergeState.isMergedCell ? 'UnMerge' :
            'Merge'}}</button>
    </div>
</template>

<script setup>
import * as wjcSheet from "@mescius/wijmo.grid.sheet";
import { ref } from "vue";

const mergeState = ref({});
const flex = ref(null);

function initializeFlexSheet(flexref) {
    flex.value = flexref;
    flexref.deferUpdate(() => {
        for (let row = 0; row < flexref.rows.length; row++) {
            for (let col = 0; col < flexref.columns.length; col++) {
                flexref.setCellData(row, col, row + col);
            }
        }
    });
    flexref.selectionChanged.addHandler(() => {
        mergeState.value = flexref.getSelectionFormatState();
    });
}

function mergeCells() {
    flex.value.mergeRange();
    mergeState.value = flex.value.getSelectionFormatState();
}
</script>

<style>
#sample-sheet {
    height: 400px;
    margin: 6px 0;
}
</style>