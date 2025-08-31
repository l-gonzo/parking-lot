<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet :initialized="initializeFlexSheet">
            <wj-sheet :name="'Country'" :itemsSource="data"></wj-sheet>
        </wj-flex-sheet>
        <table class="table table-bordered">
            <thead>
                <tr>
                    <th class="text-center" style="width: 50%;">Column</th>
                    <th class="text-center" style="width: 50%;">Order</th>
                </tr>
            </thead>
            <tbody v-if="sortManager">
                <tr v-for="(sortItem, index) of sortManager.sortDescriptions.items" :key="index"
                    @click="sortManager.sortDescriptions.moveCurrentTo(sortItem)"
                    :class="{ success: sortItem === sortManager.sortDescriptions.currentItem }">
                    <td>
                        <select class="form-control" @change="applySortColumnIndex($event, sortItem)">
                            <option value="-1"></option>
                            <option v-for="(column, i) of columns" :key="i" :selected="i === sortItem.columnIndex"
                                :value="i">{{ column }}</option>
                        </select>
                    </td>
                    <td>
                        <select class="form-control" @change="applySortAscending($event, sortItem)">
                            <option :value="true" :selected="sortItem.ascending">Ascending</option>
                            <option :value="false" :selected="!sortItem.ascending">Descending</option>
                        </select>
                    </td>
                </tr>
            </tbody>
        </table>
        <div class="btn-group">
            <button type="button" class="btn btn-default" @click="addSortLevel">Add Level</button>
            <button type="button" class="btn btn-default" @click="deleteSortLevel">Delete Level</button>
            <button type="button" class="btn btn-default" @click="copySortLevel">Copy Level</button>
        </div>
        <div class="btn-group">
            <button id="moveup" type="button" class="btn btn-default"
                :disabled="sortManager && sortManager.sortDescriptions.currentPosition <= 0" @click="moveSortLevel(-1)">
                <span class="glyphicon glyphicon-arrow-up"></span>
            </button>
            <button id="movedown" type="button" class="btn btn-default"
                :disabled="sortManager && sortManager.sortDescriptions.currentPosition >= sortManager.sortDescriptions.itemCount - 1"
                @click="moveSortLevel(1)">
                <span class="glyphicon glyphicon-arrow-down"></span>
            </button>
        </div>
        <div class="btn-group">
            <button type="button" class="btn btn-default" @click="commitSort">OK</button>
            <button type="button" class="btn btn-default" @click="cancelSort">Cancel</button>
        </div>
    </div>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcSheet from "@mescius/wijmo.grid.sheet";
import { getData, getCountries, getProducts } from "./data";
import { ref } from "vue";

const data = ref(getData(50));
const sortManager = ref(null);
const columns = ref([]);
const countries = ref(getCountries());
const products = ref(getProducts());

function initializeFlexSheet(flex) {
    flex.deferUpdate(() => {
        let column = flex.columns.getColumn("countryId");
        if (column && !column.dataMap) {
            column.dataMap = _buildDataMap(countries.value);
        }
        column = flex.columns.getColumn("productId");
        if (column && !column.dataMap) {
            column.width = 100;
            column.dataMap = _buildDataMap(products.value);
        }
        column = flex.columns.getColumn("amount");
        if (column) {
            column.format = "c2";
        }
        sortManager.value = flex.sortManager;
        columns.value = _getColumns(flex);
    });

    flex.selectedSheetChanged.addHandler(() => {
        columns.value = _getColumns(flex);
        if (!sortManager.value) {
            sortManager.value = flex.sortManager;
        }
    });

    flex.columnChanged.addHandler(() => {
        columns.value = _getColumns(flex);
    });
}

function commitSort() {
    sortManager.value.commitSort();
}

function cancelSort() {
    sortManager.value.cancelSort();
}

function addSortLevel() {
    sortManager.value.addSortLevel();
}

function deleteSortLevel() {
    sortManager.value.deleteSortLevel();
}

function copySortLevel() {
    sortManager.value.copySortLevel();
}

function moveSortLevel(offset) {
    sortManager.value.moveSortLevel(offset);
}

function applySortColumnIndex(e, sortItem) {
    sortItem.columnIndex = e.target.value;
}

function applySortAscending(e, sortItem) {
    if (e.target.value === "true") {
        sortItem.ascending = true;
    } else {
        sortItem.ascending = false;
    }
}

function _buildDataMap(items) {
    let map = [];
    for (let i = 0; i < items.length; i++) {
        map.push({ key: i, value: items[i] });
    }
    return new wjcGrid.DataMap(map, "key", "value");
}

function _getColumns(flexSheet) {
    let columns = [],
        i = 0;
    if (flexSheet) {
        for (; i < flexSheet.columns.length; i++) {
            columns.push("Column " + wjcSheet.FlexSheet.convertNumberToAlpha(i));
        }
    }
    return columns;
}
</script>

<style>
.container-fluid .wj-flexsheet {
    height: 400px;
    margin: 6px 0;
}
</style>