<template>
    <div class="container-fluid">
        <label>
            Category
            <wj-combo-box placeholder="(All Categories)" displayMemberPath="CategoryName" :isRequired="false"
                :itemsSource="categories" :selectedIndexChanged="categoryChanged" />
        </label>
        <div class="row">
            <div class="col-sm-6">
                <wj-flex-grid selectionMode="MultiRange" :showMarquee="true" :isReadOnly="true" :itemsSource="products">
                    <wj-flex-grid-column binding="ProductName" header="Product Name" :width="200" />
                    <wj-flex-grid-column binding="UnitPrice" header="Unit Price" format="n2" />
                    <wj-flex-grid-column binding="QuantityPerUnit" header="Quantity Per Unit" :width="150" />
                    <wj-flex-grid-column binding="SupplierID" header="Supplier" :dataMap="supplierMap" :width="200" />
                    <wj-flex-grid-column binding="UnitsInStock" header="In Stock" format="n0" />
                    <wj-flex-grid-column binding="UnitsOnOrder" header="On Order" format="n0" />
                </wj-flex-grid>
            </div>
            <div class="col-sm-6">
                <wj-flex-chart chartType="Bar" bindingX="ProductName" :itemsSource="products">
                    <wj-flex-chart-legend position="Bottom" />
                    <wj-flex-chart-axis wjProperty="axisX" :majorGrid="true" :axisLine="false" />
                    <wj-flex-chart-axis wjProperty="axisY" :majorGrid="false" :axisLine="false" :reversed="true" />
                    <wj-flex-chart-series binding="UnitPrice" name="Product Unit Prices (US$)" />
                </wj-flex-chart>
            </div>
        </div>
    </div>
</template>

<script setup>
import { Firestore } from "@mescius/wijmo.cloud";
import { DataMap } from "@mescius/wijmo.grid";
import { ref } from "vue";

// create the Firestore data source
const API_KEY = "AIzaSyBeEwDqO_h1KOMRekRrDizOZweSiTXRj2Y";
const PROJECT_ID = "test-9c0be";
let fireStore = new Firestore(PROJECT_ID, API_KEY, {
    collections: ["Products", "Categories", "Suppliers"],
});

// expose categories, products, supplier map

const categories = ref(fireStore.getCollection("Categories"));
const products = ref(fireStore.getCollection("Products"));
const supplierMap = ref(new DataMap(fireStore.getCollection("Suppliers"), "SupplierID", "CompanyName"));

function categoryChanged(categoryCombo) {
    let cat = categoryCombo.selectedItem;
    products.value.filter = function (item) {
        return cat == null || cat.CategoryID == item.CategoryID;
    };
}
</script>

<style>
.wj-flexgrid,
.wj-flexchart {
    height: 350px;
}

.wj-axis-y .wj-label {
    font-size: 85%;
}

.container-fluid label {
    font-weight: normal;
}

.container-fluid label .wj-control {
    font-weight: bold;
}
</style>