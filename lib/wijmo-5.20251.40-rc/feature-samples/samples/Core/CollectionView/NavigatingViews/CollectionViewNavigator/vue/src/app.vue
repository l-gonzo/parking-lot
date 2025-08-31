<template>
    <div class="app container-fluid">
        <label htmlFor="cmb-pg-size">Page Size</label>
        <wj-combo-box id="cmb-pg-size" :itemsSource="[0, 5, 10]" :selectedIndex="1" :textChanged="cbTextChanged" />
        <br />

        <label htmlFor="cv-nav">Navigate By Item</label>
        <wj-collection-view-navigator :cv="view"
            :headerFormat="'Item {currentItem:n0} of {itemCount:n0} (on page {currentPage:n0})'" />
        <br />

        <label htmlFor="cv-pg">Navigate By Page</label>
        <wj-collection-view-navigator :cv="view" :byPage="true" :headerFormat="'Page {current:n0} of {count:n0}'" />
        <br />

        <wj-flex-grid :itemsSource="view" :selectionMode="'RowRange'" :showMarquee="true" />
    </div>
</template>

<script setup>
import "src/app.css";
import { CollectionView } from "@mescius/wijmo";
import { ref } from "vue";

const view = ref(
    new CollectionView(getData(), {
        pageSize: 5,
    }),
);

function getData() {
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        names = "Abe,Bob,Chuck,Dan,Ed,Fred".split(","),
        data = [];
    for (let i = 0; i < 50; i++) {
        data.push({
            id: i,
            name: names[i % names.length],
            country: countries[i % countries.length],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.round(Math.random() * 20000),
        });
    }
    return data;
}

function cbTextChanged(cb) {
    view.value.pageSize = cb.selectedValue;
}
</script>

