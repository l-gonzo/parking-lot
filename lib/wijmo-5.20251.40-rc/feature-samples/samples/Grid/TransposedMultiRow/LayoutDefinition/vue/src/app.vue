<template>
    <div class="container-fluid">
        <label>
            Layout option:
            <wj-combo-box :itemsSource="layoutDefs" :displayMemberPath="'name'" v-model="currentLayout" />
        </label>
        <p>{{ currentLayout.descriptions.main }}</p>
        <label>Transposed MultiRow</label>
        <p>{{ currentLayout.descriptions.transposedView }}</p>
        <wj-transposed-multi-row :itemsSource="orders" :layoutDefinition="currentLayout.def"
            :initialized="gridInitialized" />
        <div>
            <button @click="exportToExcel" class="btn btn-default">
                Export To Excel
            </button>
            <button @click="exportToPdf" class="btn btn-default">
                Export To PDF
            </button>
        </div>
        <label>Ordinary MultiRow</label>
        <p>{{ currentLayout.descriptions.ordinaryView }}</p>
        <wj-multi-row :itemsSource="orders" :layoutDefinition="currentLayout.def" />
    </div>
</template>

<script setup>
import * as wjPdf from "@mescius/wijmo.pdf";
import * as wjXlsx from "@mescius/wijmo.xlsx";
import * as wjGridPdf from "@mescius/wijmo.grid.pdf";
import * as wjGridXlsx from "@mescius/wijmo.grid.xlsx";
import { getData } from "./data";
import { ref } from "vue";

const orders = ref(null);
const layoutDefs = ref(null);
const currentLayout = ref(null);
const trnMultirow = ref(null);

let appData = getData();
orders.value = appData.orders;
layoutDefs.value = appData.layoutDefs;
currentLayout.value = appData.layoutDefs.currentItem;

function gridInitialized(ctl) {
    trnMultirow.value = ctl;
}

function exportToExcel() {
    wjGridXlsx.FlexGridXlsxConverter.saveAsync(
        trnMultirow.value,
        {
            includeRowHeaders: true,
        },
        "FlexGrid.xlsx",
    );
}

function exportToPdf() {
    wjGridPdf.FlexGridPdfConverter.export(trnMultirow.value, "FlexGrid.pdf", {
        documentOptions: {
            pageSettings: {
                layout: wjPdf.PdfPageOrientation.Landscape,
            },
        },
        scaleMode: wjGridPdf.ScaleMode.ActualSize,
    });
}
</script>

<style>
.wj-transposed-multirow {
    height: 300px;
    margin: 6px 0;
}

.wj-multirow {
    height: 400px;
    margin: 6px 0;
}
</style>