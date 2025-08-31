<template>
    <main class="container-fluid">
        <wj-flex-grid :itemsSource="data" :selectionMode="'ListBox'" :alternatingRowStep="0" :allowSorting="false"
            :allowDragging="'Both'" :initialized="handleInitialized" :draggingRow="handleDraggingRow"
            :draggedRow="handleDraggedRow">
        </wj-flex-grid>
        <button @click="showCurrentItem" class="btn btn-default">
            Show current item
        </button>
    </main>
</template>

<script setup>
import "@mescius/wijmo.touch";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData(50));
const grid = ref(null);
const dragIndex = ref(null);

function handleInitialized(gridref) {
    grid.value = gridref;
}

function handleDraggingRow(s, e) {
    dragIndex.value = e.row;
    s.collectionView.moveCurrentToPosition(dragIndex.value);
}

function handleDraggedRow(s, e) {
    let dropIndex = e.row,
        arr = s.collectionView.sourceCollection;
    s.collectionView.deferUpdate(() => {
        let item = arr[dragIndex.value];
        arr.splice(dragIndex.value, 1);
        arr.splice(dropIndex, 0, item);
        s.collectionView.moveCurrentToPosition(dropIndex);
    });
}

function showCurrentItem() {
    let currItem = JSON.stringify(grid.value.collectionView.currentItem);
    alert("The currentItem is: " + currItem);
}
</script>

<style>
.wj-flexgrid {
    max-height: 400px;
    margin: 10px 0;
}

.wj-flexgrid .wj-cell {
    padding: 8px;
}
</style>