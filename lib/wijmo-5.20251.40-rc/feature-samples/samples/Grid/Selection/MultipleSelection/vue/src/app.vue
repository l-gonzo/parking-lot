<template>
    <main class="container-fluid">
        <wj-flex-grid :alternatingRowStep="0" :showMarquee="true" :anchorCursor="true" :selectionMode="'MultiRange'"
            :showSelectedHeaders="'All'" :itemsSource="data" :selectionChanged="selectionChanged"
            :initialized="initialized">
        </wj-flex-grid>
        <pre id="mr-aggregates">Ready</pre>

        <button class="btn btn-primary" @click="exportGridToCsv(false)">
            Export Whole Grid
        </button>
        <button id="btn-csv-sel" class="btn btn-primary" @click="exportGridToCsv(true)">
            Export Selection
        </button>
    </main>
</template>

<script setup>
import { glbz, format, isNumber, saveFile } from "@mescius/wijmo";
import { CellRange } from "@mescius/wijmo.grid";
import { ref } from "vue";

const data = ref(getData());
const grid = ref(null);

function getData() {
    let data = [];
    let countries = "Austria,Belgium,Chile,Denmark,Finland,Japan,UK".split(",");
    for (let i = 0; i < 300; i++) {
        data.push({
            id: i,
            from: countries[i % countries.length],
            to: countries[(i + 1) % countries.length],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            amount: Math.random() * 10000,
            extra: Math.random() * 10000,
        });
    }
    return data;
}

function initialized(s) {
    grid.value = s;
}

function selectionChanged() {
    // calculate aggregates
    let tally = { cnt: 0, cntAll: 0, sum: 0, avg: 0 },
        ranges = grid.value.selectedRanges;
    for (let i = 0; i < ranges.length; i++) {
        aggregateRange(tally, grid.value, ranges, i);
    }

    // update the display using template literals
    let msg = tally.cnt > 1 ? glbz`Count: <b>${tally.cntAll}:n0</b>\tAverage: <b>${tally.avg}:g4\tSum: <b>${tally.sum}:g4</b>` : tally.cntAll > 1 ? glbz`Count: <b>${tally.cntAll}:n0</b>` : "Ready";

    // update the display using wijmo.format
    //let msg = (tally.cnt > 1)
    //    ? format('Count: <b>{cntAll:n0}</b>\tAverage: <b>{avg:g4}</b>\tSum: <b>{sum:g4}</b>', tally)
    //    : (tally.cntAll > 1)
    //        ? format('Count: <b>{cntAll:n0}</b>', tally)
    //        : 'Ready';

    // show the result
    document.getElementById("mr-aggregates").innerHTML = msg;
}

function aggregateRange(tally, grid, ranges, index) {
    let rng = ranges[index];
    for (let r = rng.topRow; r <= rng.bottomRow; r++) {
        for (let c = rng.leftCol; c <= rng.rightCol; c++) {
            // account for overlapping ranges
            let overlapped = false;
            for (let i = 0; i < index && !overlapped; i++) {
                let rng = ranges[i];
                if (rng.contains(r, c)) {
                    overlapped = true;
                }
            }

            // tally non-overlapped cells
            if (!overlapped) {
                let data = grid.getCellData(r, c, false);
                if (isNumber(data)) {
                    // handle numbers
                    tally.cnt++;
                    tally.sum += data;
                }
                if (data !== "" && data !== null) {
                    // handle non-empty cells
                    tally.cntAll++;
                }
            }
        }
    }
    tally.avg = tally.cnt > 0 ? tally.sum / tally.cnt : 0;
}

function exportGridToCsv(selection) {
    let rng = selection
        ? null // selection plus extended selection
        : new CellRange(0, 0, grid.value.rows.length - 1, grid.value.columns.length - 1);
    let csv = grid.value.getClipString(rng, true, true);
    saveFile(csv, selection ? "FlexGridSelection.csv" : "FlexGrid.csv");
}
</script>

<style>
.wj-flexgrid {
    height: 300px;
}
</style>