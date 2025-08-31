<template>
    <main class="container-fluid">
        <div class="col-md-6">
            <h2>
                Left to Right
            </h2>
            <wj-flex-grid :itemsSource="data" />
        </div>
        <div class="col-md-6" dir="rtl">
            <h2>
                Right to Left
            </h2>
            <wj-flex-grid :itemsSource="data" />
        </div>
    </main>
</template>

<script setup>
import { CollectionView } from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(new CollectionView(_getData()));

function _getData() {
    let countries = "US,Germany,UK,Japan,China,Korea,Italy,Greece,Spain".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}
</script>

