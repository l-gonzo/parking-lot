<template>
    <div class="container-fluid">
        <h4>
            Client-Side Paging:
        </h4>
        <wj-flex-grid :items-source="view" :alternating-row-step="0" headers-visibility="Column">
        </wj-flex-grid>
        <div v-on:click="updateViewPager($event)">
            <button id="btnFirst" class="btn"><span class="wj-glyph-step-backward"></span></button>
            <button id="btnPrev" class="btn"><span class="wj-glyph-left"></span></button>
            &nbsp;&nbsp;&nbsp;Page {{ view.pageIndex + 1 }} of {{ view.pageCount }}&nbsp;&nbsp;&nbsp;
            <button id="btnNext" class="btn"><span class="wj-glyph-right"></span></button>
            <button id="btnLast" class="btn"><span class="wj-glyph-step-forward"></span></button>
        </div>
        <br />
        <h4>
            Server-Side Paging:
        </h4>
        <wj-flex-grid :items-source="odataView" :alternating-row-step="0" headers-visibility="Column"
            :is-read-only=true>
        </wj-flex-grid>
        <div v-on:click="updateOdataViewPager($event)">
            <button id="btnFirstOd" class="btn"><span class="wj-glyph-step-backward"></span></button>
            <button id="btnPrevOd" class="btn"><span class="wj-glyph-left"></span></button>
            &nbsp;&nbsp;&nbsp;Page {{ oDataViewCurrentPageIndex }} of {{ oDataViewPageCount }}&nbsp;&nbsp;&nbsp;
            <button id="btnNextOd" class="btn"><span class="wj-glyph-right"></span></button>
            <button id="btnLastOd" class="btn"><span class="wj-glyph-step-forward"></span></button>
        </div>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import * as odata from "@mescius/wijmo.odata";
import { ref } from "vue";

const view = ref(
    new wijmo.CollectionView(getData(), {
        pageSize: 6,
    }),
);

const oDataViewPageCount = ref(0);
const oDataViewCurrentPageIndex = ref(1);

const odataView = ref(
    new odata.ODataCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Customers", {
        pageSize: 6,
        pageOnServer: true,
        sortOnServer: true,
        loaded: (sender, args) => {
            oDataViewPageCount.value = odataView.value.pageCount;
        },
        pageChanged: (sender, args) => {
            oDataViewCurrentPageIndex.value = odataView.value.pageIndex + 1;
        }
    }),
);

function updateViewPager(e) {
    let btn = wijmo.closest(e.target, "button"),
        id = btn ? btn.id : "";
    //
    switch (id) {
        case "btnFirst":
            view.value.moveToFirstPage();
            break;
        case "btnPrev":
            view.value.moveToPreviousPage();
            break;
        case "btnNext":
            view.value.moveToNextPage();
            break;
        case "btnLast":
            view.value.moveToLastPage();
            break;
    }
}

function updateOdataViewPager(e) {
    let btn = wijmo.closest(e.target, "button"),
        id = btn ? btn.id : "";
    //
    switch (id) {
        case "btnFirstOd":
            odataView.value.moveToFirstPage();
            break;
        case "btnPrevOd":
            odataView.value.moveToPreviousPage();
            break;
        case "btnNextOd":
            odataView.value.moveToNextPage();
            break;
        case "btnLastOd":
            odataView.value.moveToLastPage();
            break;
    }
}
</script>

