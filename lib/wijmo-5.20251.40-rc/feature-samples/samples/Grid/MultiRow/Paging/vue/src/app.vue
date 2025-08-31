<template>
    <div class="container-fluid">
        <wj-multi-row :itemsSource="pagedOrders" :layoutDefinition="layoutDefinition"></wj-multi-row>
        <div class="btn-group">
            <button type="button" class="btn" @click="onGotoPageClick('first')">
                <span class="glyphicon glyphicon-fast-backward"></span>
            </button>
            <button type="button" class="btn" @click="onGotoPageClick('previous')">
                <span class="glyphicon glyphicon-step-backward"></span>
            </button>
            <button type="button" class="btn" v-html="pageText" disabled style="width:100px"></button>
            <button type="button" class="btn" @click="onGotoPageClick('next')">
                <span class="glyphicon glyphicon-step-forward"></span>
            </button>
            <button type="button" class="btn" @click="onGotoPageClick('last')">
                <span class="glyphicon glyphicon-fast-forward"></span>
            </button>
        </div>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { generateAppData } from "./data";
import { ref, onMounted } from "vue";

let data = generateAppData();

const pagedOrders = ref(data.pagedOrders);
const layoutDefinition = ref(data.ldThreeLines);
const pageText = ref("");
const ordersSlip = ref(null);

onMounted(function () {
    _updatePageText();
    pagedOrders.value.collectionChanged.addHandler(() => {
        _updatePageText();
    });
    pagedOrders.value.pageChanged.addHandler(() => {
        _updatePageText();
    });
});

function initSlip(ordersSlipref) {
    ordersSlip.value = ordersSlipref;
}

function _updatePageText() {
    pageText.value = wjCore.format("{index:n0} / {count:n0}", {
        index: pagedOrders.value.pageIndex + 1,
        count: pagedOrders.value.pageCount,
    });
}

function onGotoPageClick(command) {
    if (command === "first") {
        pagedOrders.value.moveToFirstPage();
    } else if (command === "previous") {
        pagedOrders.value.moveToPreviousPage();
    } else if (command === "next") {
        pagedOrders.value.moveToNextPage();
    } else if (command === "last") {
        pagedOrders.value.moveToLastPage();
    }
}
</script>

<style>
.wj-multirow {
    margin: 6px 0;
    max-height: 800px
}
</style>