<template>
    <main class="container-fluid">
        <wj-combo-box :itemsSource="theList" :initialized="initialized">
        </wj-combo-box>
    </main>
</template>

<script setup>
import { ref } from "vue";

const theList = ref(_loadItems([], 10));

function initialized(combo, e) {
    combo.dropDown.addEventListener("scroll", (e) => {
        // stop adding items when the list reaches 2,000 items
        if (theList.value.length < 2000) {
            let list = e.target;
            // if the user scrolled near the bottom of the list
            if (list.scrollTop + list.clientHeight + 100 > list.scrollHeight) {
                // save scroll top, add items, refresh list, restore scroll top
                let top = list.scrollTop;
                _loadItems(theList.value, 5);
                combo.collectionView.refresh();
                list.scrollTop = top;
            }
        }
    });
}

function _loadItems(arr, cnt) {
    for (let i = 0; i < cnt; i++) {
        arr.push("item " + (arr.length + 1));
    }
    return arr;
}
</script>

<style>
body {
    margin-bottom: 24px;
}
</style>