<template>
  <main class="container-fluid">
    <button class="btn btn-default" v-on:click="onReload">
      Reload
    </button>
    <wj-flex-grid :items-source="data" allow-resizing="Both" :initialized="initialGrid"></wj-flex-grid>
  </main>
</template>

<script setup>
import { getData } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getData());
const grid = ref(null);

onMounted(function () {
    var heightMap = null;
    grid.value.loadingRows.addHandler(() => {
        // save
        heightMap = new Map();
        grid.value.rows.forEach((row) => {
            heightMap.set(row.dataItem, row.height);
        });
        console.log("saved");
    });
    grid.value.loadedRows.addHandler(() => {
        // restore
        grid.value.rows.forEach((row) => {
            let height = heightMap.get(row.dataItem);
            if (height != null) {
                row.height = height;
            }
        });
        console.log("restored");
    });
});

function initialGrid(gridref) {
    grid.value = gridref;
}

function onReload() {
    grid.value.collectionView.refresh();
}
</script>

<style>
.wj-flexgrid {
  max-height: 250px;
  margin: 6px 0;
}
</style>