<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet :initialized="initializeFlexSheet">
            <wj-sheet :name="'Country'" :itemsSource="data"></wj-sheet>
        </wj-flex-sheet>
        <button @click="showFilter" type="button" class="btn btn-default">Show Filter</button>
    </div>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { getData, getCountries, getProducts } from "./data";
import { ref } from "vue";

const data = ref(getData(50));
const products = ref(getProducts());
const countries = ref(getCountries());
const flex = ref(null);

function initializeFlexSheet(flexref) {
    flexref.deferUpdate(() => {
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
    });
    flex.value = flexref;
}

function showFilter() {
    flex.value.showColumnFilter();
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