<template>
    <main class="container-fluid">
        <wj-flex-grid-search ref="theSearch" placeholder="FlexGridSearch" />
        <wj-flex-grid ref="theGrid" :itemsSource="data">
            <wj-flex-grid-filter />
        </wj-flex-grid>
        <p>
            The total item count is now <b>{{ itemCount }}</b>.
        </p>
    </main>
</template>

<script setup>
import { Control, CollectionView } from "@mescius/wijmo";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const theGrid = ref(null);
const theSearch = ref(null);
const itemCount = ref(null);

let view = new CollectionView(getData(), {
    collectionChanged: (s) => {
        itemCount.value = s.totalItemCount;
    },
});

const data = ref(view);

onMounted(function () {
    let grid = Control.getControl(theGrid.value.$el);
    let search = Control.getControl(theSearch.value.$el);
    search.grid = grid;
});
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