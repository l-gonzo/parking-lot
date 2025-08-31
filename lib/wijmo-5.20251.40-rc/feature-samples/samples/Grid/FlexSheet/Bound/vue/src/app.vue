<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet id="sample-sheet" :initialized="initializeFlexSheet">
            <wj-sheet :name="'Country'" :itemsSource="data"></wj-sheet>
        </wj-flex-sheet>
    </div>
</template>

<script setup>
import * as wjcSheet from "@mescius/wijmo.grid.sheet";
import * as wjcGrid from "@mescius/wijmo.grid";
import { getData, countries, products } from "./data";
import { ref } from "vue";

const data = ref(getData(50));
const countriesRef = ref(countries);
const productsRef = ref(products);

function initializeFlexSheet(flex) {
    flex.deferUpdate(() => {
        let column = flex.columns.getColumn("countryId");
        if (column && !column.dataMap) {
            column.dataMap = buildDataMap(countriesRef.value);
        }
        column = flex.columns.getColumn("productId");
        if (column && !column.dataMap) {
            column.dataMap = buildDataMap(productsRef.value);
        }
        column = flex.columns.getColumn("amount");
        if (column) {
            column.format = "c2";
        }
    });
}

function buildDataMap(items) {
    let map = [];
    for (let i = 0; i < items.length; i++) {
        map.push({ key: i, value: items[i] });
    }
    return new wjcGrid.DataMap(map, "key", "value");
}
</script>

<style>
#sample-sheet {
    height: 400px;
    margin: 6px 0;
}
</style>