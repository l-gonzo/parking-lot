<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-4 panel">
                <h4 class="sample-h4">
                    Sort Dimension fields
                </h4>
                <label>
                    Country:
                    <wj-combo-box :items-source="sortOptions" :selectedIndexChanged="onCountrySelectedIndexChanged">
                    </wj-combo-box>
                </label>
                <label>
                    Product:
                    <wj-combo-box :items-source="sortOptions" :selectedIndexChanged="onProductSelectedIndexChanged">
                    </wj-combo-box>
                </label>
                <h4 class="sample-h4">
                    Sort Measure fields
                </h4>
                <label>
                    Sales:
                    <wj-combo-box :items-source="sortOptions2" :initialized="initializeSortSales"
                        :selectedIndexChanged="updateMeasureSort">
                    </wj-combo-box>
                </label>
                <label>
                    Expenses:
                    <wj-combo-box :items-source="sortOptions2" :initialized="initializeSortExpenses"
                        :selectedIndexChanged="updateMeasureSort">
                    </wj-combo-box>
                </label>
                <label>
                    Subtotals:
                    <input id="subtotals" type="checkbox" v-on:click="onSubtotalsClick">
                </label>
            </div>
            <div class="col-sm-8">
                <wj-pivot-grid :items-source="ng" :initialized="initializePivotGrid">
                </wj-pivot-grid>
            </div>
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcCore from "@mescius/wijmo";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref } from "vue";

const ng = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(100),
        rowFields: ["Country", "Product"],
        valueFields: ["Sales", "Expenses"],
    }),
);
const sortSales = ref(null);
const sortExpenses = ref(null);
const sortOptions = ref("Ascending,Descending".split(","));
const sortOptions2 = ref("None,Ascending,Descending".split(","));
const pivotGrid = ref(null);

function initializePivotGrid(pivotGridref) {
    pivotGrid.value = pivotGridref;
}

function initializeSortSales(combo) {
    sortSales.value = combo;
}

function initializeSortExpenses(combo) {
    sortExpenses.value = combo;
}

function onCountrySelectedIndexChanged(combo) {
    ng.value.fields.getField("Country").descending = combo.selectedIndex == 1;
}

function onProductSelectedIndexChanged(combo) {
    ng.value.fields.getField("Product").descending = combo.selectedIndex == 1;
}

function onSubtotalsClick(e) {
    ng.value.showRowTotals = e.target.checked ? wjcOlap.ShowTotals.Subtotals : wjcOlap.ShowTotals.GrandTotals;
}

function updateMeasureSort() {
    if (sortSales.value && sortExpenses.value) {
        let sd = ng.value.pivotView.sortDescriptions;
        sd.clear();
        _addMeasureSort("Sales", sortSales.value.text);
        _addMeasureSort("Expenses", sortExpenses.value.text);
    }
}

function _addMeasureSort(fieldName, sortDirection) {
    if (sortDirection != "None") {
        let sd = ng.value.pivotView.sortDescriptions,
            cols = pivotGrid.value.columns;
        for (let c = 0; c < cols.length; c++) {
            let binding = cols[c].binding;
            if (binding.indexOf(fieldName) == 0) {
                sd.push(new wjcCore.SortDescription(binding, sortDirection == "Ascending"));
            }
        }
    }
}
</script>

<style>
.wj-pivotgrid {
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

.panel label {
    display: block;
}

.panel label .wj-combobox {
    font-weight: normal;
}

h4.sample-h4 {
    margin-top: 20pt;
}

body {
    margin-bottom: 24pt;
}
</style>