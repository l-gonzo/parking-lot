<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet :initialized="initializeFlexSheet">
            <wj-sheet :name="'Country'" :itemsSource="data"></wj-sheet>
            <wj-sheet :name="'Unbound'" :rowCount="20" :columnCount="8"></wj-sheet>
        </wj-flex-sheet>
        <div class="form-inline well well-lg">
            <input type="file" class="form-control" id="importFile"
                accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet">
            <button class="btn btn-default" @click="load">Load</button>
        </div>
        <div class="form-inline well well-lg">
            File Name:
            <input type="text" class="form-control" v-model="fileName">
            <button class="btn btn-default" @click="save">Save</button>
        </div>
    </div>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcSheet from "@mescius/wijmo.grid.sheet";
import { getData, getCountries, getProducts } from "./data";
import { ref } from "vue";

const data = ref(getData(50));
const countries = ref(getCountries());
const products = ref(getProducts());
const fileName = ref("");
const flex = ref(null);

function initializeFlexSheet(flexref) {
    flexref.deferUpdate(() => {
        let sheetIdx, sheetName, colIdx, rowIdx;

        // initialize the dataMap for the bound sheet.
        if (flex) {
            for (sheetIdx = 0; sheetIdx < flexref.sheets.length; sheetIdx++) {
                flexref.selectedSheetIndex = sheetIdx;
                sheetName = flexref.selectedSheet.name;
                if (sheetName === "Country") {
                    let column = flexref.columns.getColumn("countryId");
                    if (column && !column.dataMap) {
                        column.dataMap = _buildDataMap(countries.value);
                    }
                    column = flexref.columns.getColumn("productId");
                    if (column && !column.dataMap) {
                        column.dataMap = _buildDataMap(products.value);
                    }
                    column = flexref.columns.getColumn("amount");
                    if (column) {
                        column.format = "c2";
                    }
                } else {
                    for (colIdx = 0; colIdx < flexref.columns.length; colIdx++) {
                        for (rowIdx = 0; rowIdx < flexref.rows.length; rowIdx++) {
                            flexref.setCellData(rowIdx, colIdx, colIdx + rowIdx);
                        }
                    }
                }
            }
            flexref.selectedSheetIndex = 0;
        }
    });
    flex.value = flexref;
}

function load() {
    let fileInput = document.getElementById("importFile");
    if (flex.value && fileInput.files[0]) {
        flex.value.loadAsync(fileInput.files[0]);
    }
}

function save() {
    let filename;
    if (!!fileName.value) {
        filename = fileName.value;
    } else {
        filename = "FlexSheet.xlsx";
    }
    flex.value.saveAsync(filename);
}

function _buildDataMap(items) {
    let map = [];
    for (let i = 0; i < items.length; i++) {
        map.push({ key: i, value: items[i] });
    }
    return new wjcGrid.DataMap(map, "key", "value");
}
</script>

<style>
.container-fluid .wj-flexsheet {
    height: 400px;
    margin: 6px 0;
}
</style>