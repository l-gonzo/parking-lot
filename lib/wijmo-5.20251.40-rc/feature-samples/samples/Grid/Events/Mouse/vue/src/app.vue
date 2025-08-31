<template>
    <main class="container-fluid">
        <div id="log">please move the mouse over the grid</div>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :formatItem="formatFlexGrid" :initialized="flexInitialized"></wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(
    new wijmo.CollectionView(getData(), {
        groupDescriptions: ["country"], // group data by country
    }),
);

function formatFlexGrid(s, e) {
    // add 'button' to country cells
    if (e.panel == s.cells) {
        if (s.columns[e.col].binding == "country" && !(s.rows[e.row] instanceof wjcGrid.GroupRow)) {
            if (s.editRange != null && s.editRange.contains(e.row, e.col)) {
                let spanEle = document.createElement("span");
                spanEle.className = "my-button";
                spanEle.innerHTML = "&#x2b24;";
                s.activeEditor.style.width = "75%";
                e.cell.insertBefore(spanEle, s.activeEditor);
            } else {
                let html = '<span class="my-button">&#x2b24;</span>' + e.cell.innerHTML;
                e.cell.innerHTML = html;
            }
        }
    }
}

function flexInitialized(flexgrid) {
    flexgrid.addEventListener(flexgrid.hostElement, "mousemove", (e) => {
        let ht = flexgrid.hitTest(e);
        let logText = wijmo.format("panel <b>{cellType}</b> row <b>{row}</b> col <b>{col}</b>", {
            cellType: wjcGrid.CellType[ht.cellType],
            row: ht.row,
            col: ht.col,
        });
        if (e.target.classList.contains("my-button")) {
            logText += " (fake button!)";
        } else if (e.target.tagName == "INPUT" && e.target.type == "checkbox") {
            logText += " (checkbox!)";
        } else if (ht.panel == flexgrid.cells) {
            if (flexgrid.rows[ht.row] instanceof wjcGrid.GroupRow) {
                logText += " (group row)";
            } else {
                logText += " (value: <b>" + flexgrid.cells.getCellData(ht.row, ht.col, true) + "</b>)";
            }
        }
        document.querySelector("#log").innerHTML = logText;
    });
}
</script>

<style>
.wj-flexgrid {
    max-height: 220px;
}

#log {
    font-style: italic;
    text-align: center;
    margin-bottom: 10px;
    color: #000;
}

.my-button {
    opacity: 0.5;
    margin: 0 6px;
}

.my-button:hover {
    color: orange;
}

body {
    margin-bottom: 24px;
}
</style>