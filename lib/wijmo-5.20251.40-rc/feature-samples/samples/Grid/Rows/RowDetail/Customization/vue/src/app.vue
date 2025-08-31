<template>
    <main class="container-fluid">
        <h3>Using custom elements to show or hide details</h3>
        <p>
            This grid shows product categories on each row with custom show/hide elements. Expanding
            the rows shows an HTML element with information about
            the products in that category:
        </p>
        <wj-flex-grid id="customDetail" :itemsSource="categories" :isReadOnly=true headersVisibility="Column"
            selectionMode="Row">
            <wj-flex-grid-detail :isAnimated=true v-slot="ctx" ref="rowDetail" :detailVisibilityMode="'Code'"
                :rowHasDetail="rowHasDetailFn">
                ID: <b>{{ ctx.item.CategoryID }}</b><br />
                Name: <b>{{ ctx.item.CategoryName }}</b><br />
                Description: <b>{{ ctx.item.Description }}</b><br />
                <button class="btn btn-default btn-xs" @click="hideDetail(ctx.row)">Hide Detail</button>
            </wj-flex-grid-detail>
            <wj-flex-grid-column header="Category Name" binding="CategoryName" :isReadOnly=true width="*">
                <wj-flex-grid-cell-template cellType="Cell" v-slot="ctx">
                    <span v-if="!isDetailAvailable(ctx.row)" class="glyphicon"></span>
                    <span v-if="isDetailAvailable(ctx.row) && isDetailVisible(ctx.row)"
                        class="glyphicon glyphicon-chevron-up" @click="hideDetail(ctx.row)"></span>
                    <span v-if="isDetailAvailable(ctx.row) && !isDetailVisible(ctx.row)"
                        class="glyphicon glyphicon-chevron-down" @click="showDetail(ctx.row)"></span>
                    {{ ctx.item.CategoryName }} (ID: {{ ctx.item.CategoryID }})
                </wj-flex-grid-cell-template>
            </wj-flex-grid-column>
            <wj-flex-grid-column header="Description" binding="Description" width="2*"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { ODataCollectionView } from "@mescius/wijmo.odata";
import { ref, onMounted } from "vue";

const categories = ref([]);
const products = ref([]);
const _catToProductMap = ref(null);
const rowDetailControl = ref(null);
const rowHasDetailFn = (row) => !(row.dataItem.CategoryID % 2);
const rowDetail = ref(null);

onMounted(function () {
    const url = "https://services.odata.org/Northwind/Northwind.svc";
    categories.value = new ODataCollectionView(url, "Categories", {
        fields: ["CategoryID", "CategoryName", "Description"],
    });
    products.value = new ODataCollectionView(url, "Products");
    _catToProductMap.value = new Map();
    rowDetailControl.value = rowDetail.value.control;
});

function getProducts(categoryID) {
    let categoryProducts = _catToProductMap.value.get(categoryID);
    if (!categoryProducts) {
        categoryProducts = products.value.items.filter((product) => product.CategoryID === categoryID);
        _catToProductMap.value.set(categoryID, categoryProducts);
    }
    return categoryProducts;
}

function isDetailAvailable(row) {
    return rowDetailControl.value.isDetailAvailable(row);
}

function isDetailVisible(row) {
    return rowDetailControl.value.isDetailVisible(row);
}

function hideDetail(row) {
    return rowDetailControl.value.hideDetail(row);
}

function showDetail(row) {
    return rowDetailControl.value.showDetail(row, true);
}
</script>

<style>
.wj-flexgrid {
    max-height: 350px;
}

body {
    margin-bottom: 20pt;
}

#customDetail .glyphicon {
    font-size: 1.25em;
    margin-right: 0.5em;
    cursor: pointer;
    color: gray;
    width: 1em;
}
</style>