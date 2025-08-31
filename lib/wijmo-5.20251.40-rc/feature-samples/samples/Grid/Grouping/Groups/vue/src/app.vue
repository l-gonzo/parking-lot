<template>
    <div class="container-fluid">
        <p>This example groups the data by country and by product:</p>
        <wj-flex-grid :itemsSource="gridData" :initialized="initializeGrid"></wj-flex-grid>
        <p>
            This example groups the data by country and product, and
            hides those columns to achieve a cleaner appearance:
        </p>
        <wj-flex-grid :itemsSource="hideColsGridData" :initialized="initializeHideColsGrid">
            <wj-flex-grid-column :binding="'country'" :header="'Country'" :visible="false"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'product'" :header="'Product'" :visible="false"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'downloads'" :header="'Downloads'" :width="'*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'sales'" :header="'Sales'" :width="'*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'expenses'" :header="'Expenses'" :width="'*'"></wj-flex-grid-column>
        </wj-flex-grid>
    </div>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcCore from "@mescius/wijmo";
import * as wjcGridFilter from "@mescius/wijmo.grid.filter";
import { ref } from "vue";

const products = ref(["Phones", "Computers", "Cameras", "Stereos"]);
const countries = ref(["US", "Germany", "UK", "Japan", "Italy", "Greece"]);
const gridData = ref(null);
const hideColsGridData = ref(null);

var dataSource = getData();
gridData.value = new wjcCore.CollectionView(dataSource, {
    sortDescriptions: ["country", "product"],
    groupDescriptions: ["country", "product"]
});
hideColsGridData.value = new wjcCore.CollectionView(dataSource, {
    sortDescriptions: ["country", "product"],
    groupDescriptions: ["country", "product"]
});

function initializeGrid(grid) {
    grid.select(new wjcGrid.CellRange(0, 0), true);
}

function initializeHideColsGrid(hideColsGrid) {
    setTimeout(() => {
        hideColsGrid.select(new wjcGrid.CellRange(0, 2), true);
    });
}

function getData() {
    // generate some random data
    let data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries.value[i % countries.value.length],
            product: products.value[i % products.value.length],
            downloads: Math.round(100 + Math.random() * 10000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }

    return data;
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin: 10px 0;
}

body {
    margin-bottom: 20px;
}
</style>