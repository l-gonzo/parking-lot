<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="flexInitialized" />
        <p>
            The grid now has <span id="rowCount">{{ rowCount }}</span> rows and
            <span id="cellCount">{{ cellCount }}</span> cell elements.
        </p>
    </main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(_getData(100));
const rowCount = ref("");
const cellCount = ref("");

function flexInitialized(flexgrid) {
    rowCount.value = flexgrid.rows.length.toString();
    cellCount.value = flexgrid.hostElement.querySelectorAll(".wj-cell").length.toString();
    flexgrid.updatedView.addHandler((s, e) => {
        rowCount.value = s.rows.length.toString();
        cellCount.value = s.hostElement.querySelectorAll(".wj-cell").length.toString();
    });
    flexgrid.scrollPositionChanged.addHandler((s, e) => {
        // if we're close to the bottom, add 20 items
        if (s.viewRange.bottomRow >= s.rows.length - 1) {
            let view = s.collectionView;
            let index = view.currentPosition; // keep position in case the view is sorted
            _addData(data.value, 20);
            view.refresh();
            view.currentPosition = index;
        }
    });
}

function _getData(cnt, start) {
    let data = [];
    let countries = "USA,Germany,UK,Japan,Italy,Greece".split(",");
    if (start == null) {
        start = 0;
    }
    for (let i = 0; i < cnt; i++) {
        data.push({
            id: i + start,
            country: countries[i % countries.length],
            date: new Date(2014, i % 12, i % 28),
            amount: Math.random() * 10000,
            active: i % 4 === 0,
        });
    }
    return data;
}

function _addData(data, cnt) {
    let more = _getData(cnt, data.length);
    for (let i = 0; i < more.length; i++) {
        data.push(more[i]);
    }
}
</script>

<style>
.wj-flexgrid {
    height: 250px;
    margin: 6px 0px;
}

#rowCount,
#cellCount {
    font-weight: bold;
}

body {
    margin-bottom: 24pt;
}
</style>