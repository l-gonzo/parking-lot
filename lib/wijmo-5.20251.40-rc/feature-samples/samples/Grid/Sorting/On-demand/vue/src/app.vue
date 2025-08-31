<template>
    <main class="container-fluid">
        <wj-flex-grid :alternatingRowStep="0" :itemsSource="data">
            <wj-flex-grid-filter />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { CollectionView } from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(
    new CollectionView(_getData(), {
        refreshOnEdit: false, // on-demand sorting and filtering
    }),
);

function _getData() {
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}
</script>

