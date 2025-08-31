<template>
    <main class="container-fluid">
        <p>Drag rows from the grid by the row header:</p>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="initGrid"></wj-flex-grid>
        <p>And drop them here:</p>
        <div id="theTarget" style="height:100px;background-color:#e0e0e0;padding:6px;border-radius:2px;">Drop rows
            here...</div>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getData());
const flex = ref(null);

onMounted(function () {
    _makeDragSource(flex.value);
    _makeDropTarget(document.querySelector("#theTarget"));
});

function initGrid(grid) {
    flex.value = grid;
}

function _makeDragSource(s) {
    // make rows draggable
    s.itemFormatter = (panel, r, c, cell) => {
        if (panel.cellType == wjcGrid.CellType.RowHeader) {
            cell.textContent = (r + 1).toString();
            cell.draggable = true;
        }
    };
    // disable built-in row drag/drop
    s.addEventListener(
        s.hostElement,
        "mousedown",
        (e) => {
            if (s.hitTest(e).cellType == wjcGrid.CellType.RowHeader) {
                e.stopPropagation();
            }
        },
        true,
    );
    // handle drag start
    s.addEventListener(
        s.hostElement,
        "dragstart",
        (e) => {
            let ht = s.hitTest(e);
            if (ht.cellType == wjcGrid.CellType.RowHeader) {
                s.select(new wjcGrid.CellRange(ht.row, 0, ht.row, s.columns.length - 1));
                e.dataTransfer.effectAllowed = "copy";
                e.dataTransfer.setData("text", ht.row.toString());
            }
        },
        true,
    );
}

function _makeDropTarget(s) {
    s.addEventListener("dragover", (e) => {
        let dragRow = e.dataTransfer.getData("text");
        if (dragRow != null) {
            e.dataTransfer.dropEffect = "copy";
            e.preventDefault();
        }
    });
    s.addEventListener("drop", (e) => {
        let dragRow = e.dataTransfer.getData("text");
        if (dragRow != null) {
            let item = flex.value.rows[parseInt(dragRow)].dataItem;
            alert("thanks for dropping row " + JSON.stringify(item) + " here.");
            e.preventDefault();
        }
    });
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin-bottom: 12px;
}

body {
    margin-bottom: 24pt;
}
</style>