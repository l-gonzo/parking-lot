<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theCombo">Select an item:</label>
            <wj-combo-box id="theCombo" :displayMemberPath="'country'" :itemsSource="data"
                :initialized="initCombo"></wj-combo-box>
        </div>
        <div v-if="theCombo.collectionView.currentItem">
            <div>Country: <b>{{ theCombo.collectionView.currentItem.country }}</b></div>
            <div>GDP (M$/yr): <b>{{ formatCurrency(theCombo.collectionView.currentItem.gdpm) }}</b></div>
            <div>Population (thousands): <b>{{ formatNumber(theCombo.collectionView.currentItem.popk) }}</b></div>
            <div>GRP/Capita: <b>{{ formatCurrency(theCombo.collectionView.currentItem.gdpcap) }}</b></div>
            <div>Rank: <b>{{ theCombo.collectionView.currentItem.id }}</b></div>
        </div>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const theCombo = ref({
    collectionView: {
        currentItem: null,
    },
});
const data = ref(
    new wijmo.CollectionView(getData(), {
        // 20 million people or more
        filter: (item) => item.popk > 20000,
        // sort and filter the collectionView
        sortDescriptions: [new wijmo.SortDescription("country", true)],
    }),
);

function initCombo(combo) {
    theCombo.value = combo;
}

function formatCurrency(number) {
    return wijmo.Globalize.format(number, "c0");
}

function formatNumber(number) {
    return wijmo.Globalize.format(number, "n");
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>