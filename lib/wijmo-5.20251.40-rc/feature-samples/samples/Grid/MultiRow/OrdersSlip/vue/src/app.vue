<template>
    <div class="container-fluid">
        <wj-multi-row :initialized="initSlip" :itemsSource="data" :layoutDefinition="layoutDefinition"></wj-multi-row>
        <div class="btn-group">
            <button class="btn btn-default" @click="onExportXlsxClick">
                Export to Excel
            </button>
            <button class="btn btn-default" @click="onExportPdfClick">
                Export to PDF
            </button>
        </div>
    </div>
</template>

<script setup>
import * as wjPdf from "@mescius/wijmo.pdf";
import * as wjGridXlsx from "@mescius/wijmo.grid.xlsx";
import * as wjGridPdf from "@mescius/wijmo.grid.pdf";
import { generateOrdersSlipData, generateLayoutDef } from "./data";
import { ref } from "vue";

const data = ref(generateOrdersSlipData());
const layoutDefinition = ref(generateLayoutDef());
const ordersSlip = ref(null);

function initSlip(ordersSlipref) {
    ordersSlip.value = ordersSlipref;
}

function _getData() {
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            country: countries[i],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}

function onExportXlsxClick() {
    wjGridXlsx.FlexGridXlsxConverter.saveAsync(ordersSlip.value, null, "OrdersSlip.xlsx");
}

function onExportPdfClick() {
    let doc = new wjPdf.PdfDocument({
            header: {
                declarative: {
                    text: "\t&[Page]\\&[Pages]",
                },
            },
            footer: {
                declarative: {
                    text: "\t&[Page]\\&[Pages]",
                },
            },
            ended: function (sender, args) {
                wjPdf.saveBlob(args.blob, "OrdersSlip.pdf");
            },
        }),
        settings = {
            styles: {
                cellStyle: {
                    backgroundColor: "#ffffff",
                    borderColor: "#c6c6c6",
                },
                altCellStyle: {
                    backgroundColor: "#C0FFC0",
                },
                headerCellStyle: {
                    backgroundColor: "#eaeaea",
                },
            },
        };

    wjGridPdf.FlexGridPdfConverter.draw(ordersSlip.value, doc, null, null, settings);
    doc.end();
}
</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}
</style>