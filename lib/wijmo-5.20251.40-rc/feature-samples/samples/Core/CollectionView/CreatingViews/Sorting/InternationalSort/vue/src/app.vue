<template>
    <div class="container-fluid">
        <button class="btn" v-on:click="sort(true)">Sort Ascending</button>
        <button class="btn" v-on:click="sort(false)">Sort Descending</button>

        <div class="row">
            <div class="col-xs-6">
                <h4>
                    JavaScript array.sort:
                </h4>
                <ol>
                    <li v-for="item in array" :key="item">
                        {{ item }}
                    </li>
                </ol>
            </div>
            <div class="col-xs-6">
                <h4>
                    CollectionView.sort:
                </h4>
                <ol>
                    <li v-for="item in view.items" :key="item">
                        {{ item }}
                    </li>
                </ol>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const array = ref(getData());
const view = ref(new wijmo.CollectionView(getData()));

onMounted(function () {
    sort(true);
});

function sort(ascending) {
    // sort JavaScript array
    array.value.sort();
    if (!ascending) {
        array.value.reverse();
    }
    //
    // sort CollectionView
    view.value.sortDescriptions.clear();
    view.value.sortDescriptions.push(new wijmo.SortDescription(null, ascending));
}
</script>

