<template>
    <main class="container-fluid">
        <h3>HTML in Row Details</h3>
        <p>
            This grid shows product categories on each row. Expanding
            the rows shows an HTML element with information about
            the products in that category:
        </p>
        <wj-flex-grid :itemsSource="categories" :isReadOnly=true>
            <wj-flex-grid-column header="Name" binding="CategoryName" width="*"></wj-flex-grid-column>
            <wj-flex-grid-column header="Description" binding="Description" width="2*" :allow-sorting="false"></wj-flex-grid-column>
            <wj-flex-grid-detail :isAnimated=true v-slot="ctx">
                ID: <b>{{ ctx.item.CategoryID }}</b><br />
                Name: <b>{{ ctx.item.CategoryName }}</b><br />
                Description: <b>{{ ctx.item.Description }}</b><br />
                Products: <b>{{ getProducts(ctx.item.CategoryID).length }} items</b><br />
                <ol>
                    <li v-for="p in getProducts(ctx.item.CategoryID)" v-bind:key="p">{{ p.ProductName }}</li>
                </ol>
            </wj-flex-grid-detail>
        </wj-flex-grid>
        <h3>Grids in Row Details</h3>
        <p>
            You can add anything you want to the detail rows,
            including other grids. This example shows the same
            categories, but the detail row uses another grid
            to show the products:
        </p>
        <wj-flex-grid :autoGenerateColumns=false :itemsSource="categories" :isReadOnly=true>
            <wj-flex-grid-column header="Category Name" binding="CategoryName" width="*"></wj-flex-grid-column>
            <wj-flex-grid-column header="Description" binding="Description" width="2*" :allow-sorting="false"></wj-flex-grid-column>
            <wj-flex-grid-detail :maxHeight=250 v-slot="ctx">
                <wj-flex-grid :itemsSource="getProducts(ctx.item.CategoryID)" :isReadOnly="true"
                    headersVisibility="Column">
                    <wj-flex-grid-column header="ID" binding="ProductID"></wj-flex-grid-column>
                    <wj-flex-grid-column header="Name" binding="ProductName"></wj-flex-grid-column>
                    <wj-flex-grid-column header="Qty/Unit" binding="QuantityPerUnit"></wj-flex-grid-column>
                    <wj-flex-grid-column header="Unit Price" binding="UnitPrice"></wj-flex-grid-column>
                    <wj-flex-grid-column header="Discontinued" binding="Discontinued"></wj-flex-grid-column>
                </wj-flex-grid>
            </wj-flex-grid-detail>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjOdata from "@mescius/wijmo.odata";
import * as wjGrid from "@mescius/wijmo.grid";
import * as wjGridDetail from "@mescius/wijmo.grid.detail";
import { ref, onMounted } from "vue";

const categories = ref([]);
const products = ref([]);
const _catToProductMap = ref(null);

onMounted(function () {
    var url = "https://services.odata.org/Northwind/Northwind.svc";
    categories.value = new wjOdata.ODataCollectionView(url, "Categories", {
        fields: ["CategoryID", "CategoryName", "Description"],
    });
    products.value = new wjOdata.ODataCollectionView(url, "Products");
    _catToProductMap.value = new Map();
});

function getProducts(categoryID) {
    let categoryProducts = _catToProductMap.value.get(categoryID);
    if (!categoryProducts) {
        categoryProducts = products.value.items.filter((product) => product.CategoryID === categoryID);
        _catToProductMap.value.set(categoryID, categoryProducts);
    }
    return categoryProducts;
}
</script>

<style>
.wj-flexgrid {
    max-height: 350px;
}

body {
    margin-bottom: 20pt;
}
</style>