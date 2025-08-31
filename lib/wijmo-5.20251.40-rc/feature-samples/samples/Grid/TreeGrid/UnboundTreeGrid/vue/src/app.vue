<template>
  <main class="container-fluid">
    <wj-flex-grid headers-visibility="Column" selection-mode="Row" :beginningEdit="onBeginningEdit"
      :initialized="initialGrid">
    </wj-flex-grid>
  </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { getWorkers } from "./data";
import { ref, onMounted } from "vue";

null;
const workersGrid = ref(null);

onMounted(function () {
    let workers = getWorkers();
    // add columns
    workersGrid.value.columns.push(new wjcGrid.Column({ header: "Name" }));
    workersGrid.value.columns.push(new wjcGrid.Column({ header: "Hours", dataType: "Number", format: "n2" }));
    workersGrid.value.columns.push(new wjcGrid.Column({ header: "Rate", dataType: "Number", format: "n2" }));
    // add rows
    for (let w = 0; w < workers.length; w++) {
        // add worker
        let worker = workers[w];
        let row = new wjcGrid.GroupRow();
        row.dataItem = worker;
        row.isReadOnly = false;
        row.level = 0;
        workersGrid.value.rows.push(row);
        workersGrid.value.setCellData(row.index, 0, worker.name);
        for (let c = 0; c < worker.checks.length; c++) {
            // add check
            let check = worker.checks[c];
            row = new wjcGrid.GroupRow();
            row.dataItem = check;
            row.isReadOnly = false;
            row.level = 1;
            workersGrid.value.rows.push(row);
            workersGrid.value.setCellData(row.index, 0, check.name);
            for (let e = 0; e < check.earnings.length; e++) {
                // add earning
                let earning = check.earnings[e];
                row = new wjcGrid.GroupRow();
                row.dataItem = earning;
                row.isReadOnly = false;
                row.level = 2;
                workersGrid.value.rows.push(row);
                workersGrid.value.setCellData(row.index, 0, earning.name);
                workersGrid.value.setCellData(row.index, 1, earning.hours);
                workersGrid.value.setCellData(row.index, 2, earning.rate);
            }
        }
    }
});

function initialGrid(grid) {
    workersGrid.value = grid;
}

function onBeginningEdit(flexGird, e) {
    let value = e.panel.getCellData(e.row, e.col, true);
    if (value == null) {
        e.cancel = true; // can't edit!
    }
}
</script>

<style>
.wj-flexgrid {
  max-height: 220px;
  margin: 10px;
}

.wj-cell.wj-group {
  border: none;
}

.wj-cell.wj-group:not(.wj-state-selected):not(.wj-state-multi-selected) {
  background-color: white;
}

body {
  margin-bottom: 24px;
}
</style>