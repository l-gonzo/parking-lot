<template>
    <main class="container-fluid">
        <div v-html="logText" class="log"></div>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="flexInitialized"></wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(
    new wijmo.CollectionView(getData(), {
        groupDescriptions: ["country"], // group data by country
    }),
);
const logText = ref("please select a range on the grid");

function flexInitialized(flexgrid) {
    flexgrid.selectionChanged.addHandler(() => {
        if (!flexgrid.selection.isSingleCell) {
            let stats = _getSelectionStats(flexgrid);
            let fmt = stats.sum != null ? "Avg: <b>{avg:n2}</b>, Count: <b>{cnt:n0}</b>, Sum: <b>{sum:n2}</b>" : "Count: {cnt:n2}";
            logText.value = wijmo.format(fmt, stats);
        } else {
            logText.value = "please select a range on the grid";
        }
    });
}

function _getSelectionStats(grid) {
    let sel = grid.selection,
        cnt = 0,
        ncnt = 0,
        sum = 0;
    for (let r = sel.topRow; r <= sel.bottomRow; r++) {
        for (let c = sel.leftCol; c <= sel.rightCol; c++) {
            let val = grid.cells.getCellData(r, c, false);
            if (val != null) {
                cnt++;
                if (wijmo.isNumber(val)) {
                    ncnt++;
                    sum += val;
                }
            }
        }
    }
    return {
        cnt: cnt,
        sum: ncnt > 0 ? sum : null,
        avg: ncnt > 0 ? sum / ncnt : null,
    };
}
</script>

<style>
.wj-flexgrid {
    max-height: 220px;
    margin: 10px;
}

.container-fluid .log {
    font-style: italic;
    text-align: center;
    margin-bottom: 10px;
    color: #000;
}

body {
    margin-bottom: 24px;
}
</style>