<template>
    <main class="container-fluid">
        <h2>
            Default Grid
        </h2>
        <p>
            Copy and paste cell ranges like in Excel. During copying, a notification, similar to Excel, will pop up to
            indicate the process of copying cell ranges.
        </p>
        <div id="theGrid"></div>
        <div id="thePopup" class="popup">
            Some cells you are pasting are readonly and will not be updated.
            All other cells will be updated with pasted content
        </div>
        <wj-flex-grid :alternatingRowStep="0" :itemsSource="data" :copying="onCopying">
            <wj-flex-grid-column binding="id" header="ID" :isReadOnly="true"></wj-flex-grid-column>
            <wj-flex-grid-column binding="country" header="Country"></wj-flex-grid-column>
            <wj-flex-grid-column binding="active" header="Active"></wj-flex-grid-column>
            <wj-flex-grid-column binding="downloads" header="Downloads"></wj-flex-grid-column>
            <wj-flex-grid-column binding="sales" header="Sales"></wj-flex-grid-column>
            <wj-flex-grid-column binding="expenses" header="Expenses"></wj-flex-grid-column>
        </wj-flex-grid>
        <h2>
            Read-Only Grid
        </h2>
        <p>
            Copy data and column header information (pasting not allowed).
        </p>
        <wj-flex-grid copyHeaders="Column" :isReadOnly="true" :alternatingRowStep="0"
            :itemsSource="data"></wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());

function onCopying(grid, event) {
    var selRng = grid.selection,
        readOnlyCells = [];
    // check if cells in the selected range are read only
    for (var row = selRng.topRow; row <= selRng.bottomRow; row++) {
        for (var col = selRng.leftCol; col <= selRng.rightCol; col++) {
            var cell = grid.cells.getCellElement(row, col);
            if (cell && grid.columns[col].isReadOnly) readOnlyCells.push({ row: row, col: col });
        }
    }
    // show popup if a cell read-only is selected
    if (readOnlyCells.length > 0) {
        var popup = document.getElementById("thePopup");
        popup.classList.add("add-popup");
        setTimeout(function () {
            popup.classList.remove("add-popup");
        }, 3000);
    }
}
</script>

<style>
.wj-flexgrid {
    max-height: 200px;
    margin-bottom: 12px;
}

.popup {
    display: none;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    padding: 20px;
    background-color: #FFFFE0;
    border: 1px solid rgb(224, 217, 217);
    position: fixed;
    z-index: 1;
}

.add-popup {
    display: block;
}
</style>