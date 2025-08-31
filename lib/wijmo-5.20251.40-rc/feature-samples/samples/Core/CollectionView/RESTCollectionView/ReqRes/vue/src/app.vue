<template>
    <div className="container-fluid">

        <label>
            Paging
            <input id="paging" type="checkbox" :checked="view.pageSize > 0"
                v-on:click="view.pageSize = view.pageSize == 0 ? 8 : 0">
        </label>

        <br />

        <wj-collection-view-navigator :cv="view" :byPage="true" />
        <wj-flex-grid :allowAddNew="true" :allowDelete="true" :showMarquee="true" :deferResizing="true"
            :alternatingRowStep="0" selectionMode="MultiRange" :itemsSource="view" :initialized="initGrid">
            <wj-flex-grid-filter />
        </wj-flex-grid>
    </div>
</template>

<script setup>
import { RestCollectionViewReqRes } from "./rest-collection-view-reqres";
import { ref } from "vue";

const view = ref(
    new RestCollectionViewReqRes("users", {
        key: "id",
        pageSize: 8,
    }),
);

function initGrid(s) {
    s.topLeftCells.columns[0].cellTemplate = function ($) {
        return $.text || ($.row.index + 1).toString();
    };
}
</script>

<style>
body {
    margin-bottom: 36pt;
}

.wj-flexgrid {
    max-height: 400px;
}
</style>