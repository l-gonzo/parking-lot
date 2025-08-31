<template>
    <main class="container-fluid">
        <div class="form-group">
            <wj-auto-complete :displayMemberPath="'country'" :itemsSource="view.items">
            </wj-auto-complete>
        </div>
        <div class="form-check">
            <label class="form-check-label" for="filter">Apply Filter</label>
            <input id="filter" type="checkbox" v-model="filter" @click="filterItem">
        </div>
        <div>Source list contains <b>{{ formatNumber(view.items.length) }}</b> countries.</div>
    </main>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const view = ref(
    new wijmo.CollectionView(getData(), {
        filter: theFilterFunction,
    }),
);
const filter = ref(true);

function theFilterFunction(item) {
    return item.popk > 50000;
}

function filterItem(e) {
    view.value.filter = e.target.checked ? theFilterFunction : null;
}

function formatNumber(value) {
    return wijmo.Globalize.format(value, "n0");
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