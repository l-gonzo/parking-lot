<template>
    <div class="container-fluid">
        <wj-flex-grid :items-source="view"></wj-flex-grid>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { computed } from "vue";

const view = computed(function () {
    let data = getData().sort((a, b) => {
        return a.country < b.country
            ? -1
            : a.country > b.country
                ? +1
                : a.id - b.id;
    });
    return new wijmo.CollectionView(data, { useStableSort: true });
})

</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 250px;
    margin-bottom: 12px;
}

.header {
    display: inline-block;
    width: 150px;
    text-align: right;
    font-weight: normal;
}
</style>