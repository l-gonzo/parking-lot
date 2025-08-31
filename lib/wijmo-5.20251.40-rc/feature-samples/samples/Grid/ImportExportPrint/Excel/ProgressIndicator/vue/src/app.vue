<template>
    <main class="container-fluid">
        <wj-flex-grid class="grid" :autoGenerateColumns=false :itemsSource="data" :initialized="gridInitialized">
            <wj-flex-grid-column header="ID" binding="id"></wj-flex-grid-column>
            <wj-flex-grid-column header="Country" binding="country"></wj-flex-grid-column>
            <wj-flex-grid-column header="Product" binding="product"></wj-flex-grid-column>
            <wj-flex-grid-column header="Amount" binding="amount" format="c"></wj-flex-grid-column>
            <wj-flex-grid-column header="Pending" binding="amount2" format="c2"></wj-flex-grid-column>
            <wj-flex-grid-column header="Discount" binding="discount" format="p1"></wj-flex-grid-column>
            <wj-flex-grid-column header="Active" binding="active"></wj-flex-grid-column>
        </wj-flex-grid>

        <div class="row ">
            <div class="col-md-6 col-xs-12 well well-sm">
                <wj-linear-gauge :isReadOnly=true :min=0 :max=100 :value=0 :showText="'Value'"
                    :initialized="progressBarInitialized">
                </wj-linear-gauge>
                <button class="btn btn-default" @click="exportXlsx()">Export</button>
                <button class="btn btn-default" @click="cancel()">Cancel</button>
            </div>
        </div>
    </main>
</template>

<script setup>
import * as gridXlsx from "@mescius/wijmo.grid.xlsx";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData(5000));
const flexGrid = ref(null);
const progressBar = ref(null);

function gridInitialized(ctl) {
    flexGrid.value = ctl;
}

function progressBarInitialized(ctl) {
    progressBar.value = ctl;
}

function exportXlsx() {
    gridXlsx.FlexGridXlsxConverter.saveAsync(flexGrid.value, {}, "FlexGrid.xlsx", null, null, (progress) => (progressBar.value.value = progress), true);
}

function cancel() {
    gridXlsx.FlexGridXlsxConverter.cancelAsync(() => (progressBar.value.value = 0));
}
</script>

<style>
.wj-flexgrid {
    height: 400px;
    margin: 6px 0;
}

.wj-gauge {
    margin: 20px auto;
}
</style>