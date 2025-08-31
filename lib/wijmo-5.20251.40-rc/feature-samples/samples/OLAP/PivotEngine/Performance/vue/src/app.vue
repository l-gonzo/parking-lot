<template>
    <div class="container-fluid">
        <div id="buttons" v-on:click="onButtonClick">
            <button id="10k" class="btn btn-primary">
                10k items
            </button>
            <button id="100k" class="btn btn-primary" :disabled="enable100K">
                100k items
            </button>
            <button id="500k" class="btn btn-primary" :disabled="enable500K">
                500k items
            </button>
        </div>
        <p id="result" v-html="result"></p>
        <div class="output">
            <wj-pivot-grid id="pivotGrid" :items-source="ng" />
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcCore from "@mescius/wijmo";
import * as wjcOlap from "@mescius/wijmo.olap";
import { addData } from "./data";
import { ref, onMounted } from "vue";

const ds10 = ref(addData([], 10e3));
const ds100 = ref(null);
const ds500 = ref(null);
const ds1M = ref(null);
const start = ref(0);
const enable100K = ref(true);
const enable500K = ref(true);
const result = ref("");
const ng = new wjcOlap.PivotEngine({
    autoGenerateFields: false,
    fields: [
        { binding: 'date', header: 'Quarter', format: '\"Q\"q yyyy' },
        { binding: 'date', header: 'Month', format: 'MMMM' },
        { binding: 'agent', header: 'Agent' },
        { binding: 'region', header: 'Region' },
        { binding: 'platform', header: 'Platform' },
        { binding: 'product', header: 'Product' },
        { binding: 'sales', header: 'Sales', format: 'c2' },
        { binding: 'downloads', header: 'Downloads', format: 'n0' },
        { binding: 'revenue', header: 'Revenue', format: 'c2' },
    ],
    itemsSource: addData([], 10e3),
    showRowTotals: 'Subtotals',
    rowFields: ['Quarter', 'Region'],
    columnFields: ['Platform', 'Product'],
    valueFields: ['Sales', 'Downloads'],
    updatingView: () => {
        if (start.value == 0) {
            start.value = Date.now();
        }
    },
    updatedView: (s) => {
        let fmt = 'Summarized <b>{cnt:n0}</b> items in <b>{tm:n0}</b>ms';
        result.value = wjcCore.format(fmt, {
            cnt: s.itemsSource.length,
            tm: Date.now() - start.value
        });
        start.value = 0;
    }
});

onMounted(function () {
    _createDataAsync(100e3, (data) => {
        ds100.value = data;
        enable100K.value = false;
    });
    _createDataAsync(500e3, (data) => {
        ds500.value = data;
        enable500K.value = false;
    });
});

function onButtonClick(e) {
    switch (e.target.id) {
        case "10k":
            ng.itemsSource = ds10.value;
            break;
        case "100k":
            ng.itemsSource = ds100.value;
            break;
        case "500k":
            ng.itemsSource = ds500.value;
            break;
    }
}

function _createDataAsync(cnt, callback) {
    let data = [];
    _addDataAsync(data, cnt, () => {
        callback(data);
    });
}

function _addDataAsync(data, cnt, callback) {
    setTimeout(() => {
        addData(data, Math.min(cnt - data.length, 1000));
        if (data.length == cnt) {
            callback(data);
        } else {
            _addDataAsync(data, cnt, callback);
        }
    });
}
</script>

<style>
#buttons {
    display: flex;
    margin-bottom: 6px;
}

#buttons .btn {
    margin: 6px;
    white-space: normal;
}

.output {
    display: flex;
    justify-content: center;
    margin: 6px;
}

#pivotGrid {
    width: auto;
    max-height: 300px;
}

body {
    margin-bottom: 36pt;
}
</style>