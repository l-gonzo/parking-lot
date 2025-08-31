<template>
    <div class="container-fluid">
        <label>
            outlineMode
            <input id="outline" type="checkbox" v-model="outlineMode" v-on:change="outlineModeChanged">
        </label><br />
        <label>
            custom style
            <input id="style" type="checkbox" v-model="customStyle">
        </label><br />
        <label>
            totalsBeforeData
            <input id="before" type="checkbox" v-model="ng.totalsBeforeData">
        </label><br />
        <label>
            showRowFieldHeaders
            <input id="headers" type="checkbox" v-model="showRowFieldHeaders">
        </label><br />
        <div class="row">
            <div class="col-sm-5">
                <wj-pivot-panel :items-source="ng"></wj-pivot-panel>
            </div>
            <div class="col-sm-7" :class="customStyle ? 'outline' : ''">
                <wj-pivot-grid ref="grid" :items-source="ng" :outline-mode="outlineMode"
                    :show-row-field-headers="showRowFieldHeaders">
                </wj-pivot-grid>
                <button class="btn btn-primary" v-on:click="exportToCsv()">
                    Export to CSV
                </button>
            </div>
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import { PivotEngine } from "@mescius/wijmo.olap";
import { CellRange } from "@mescius/wijmo.grid";
import { saveFile } from "@mescius/wijmo";
import { getData } from "./data";
import { ref, onMounted, getCurrentInstance } from "vue";

const ng = ref(
    new PivotEngine({
        itemsSource: getData(1000),
        showRowTotals: "Subtotals",
        showColumnTotals: "None",
        totalsBeforeData: true,
        rowFields: ["Country", "Product", "Color"],
        valueFields: ["Sales", "Expenses", "Downloads"],
    }),
);
const grid = ref(null);
const outlineMode = ref(true);
const customStyle = ref(true);
const totalsBeforeData = ref(true);
const showRowFieldHeaders = ref(true);

function outlineModeChanged() {
    if (outlineMode.value) {
        ng.value.totalsBeforeData = totalsBeforeData.value = true;
    } else {
        customStyle.value = false;
    }
}

function exportToCsv() {
    let _grid = grid.value,
        rng = new CellRange(0, 0, _grid.rows.length - 1, _grid.columns.length - 1),
        csv = _grid.getClipString(rng, true, true, true);
    saveFile(csv, "FlexGrid.csv");
}
onMounted(function(){
    grid.value = getCurrentInstance().refs.grid.control;
})
</script>

<style>
.wj-pivotgrid {
    max-height: 400px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

.outline .wj-pivotgrid .wj-cell:not(.wj-state-selected) {
    border-right: none;
    border-bottom: none;
    background: #fff;
    color: #000;
}

body {
    margin-bottom: 24pt;
}
</style>