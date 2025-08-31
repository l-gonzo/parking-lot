<template>
    <div class="container-fluid">
        <wj-multi-row id="orderDetail" :itemsSource="data" :layoutDefinition="layoutDefinition"
            :initialized="initialized"></wj-multi-row>
        <div class="btn-group">
            <button class="btn btn-default" @click="onExportXlsxClick()">Export to Excel</button>
            <button class="btn btn-default" @click="onExportPdfClick()">Export to PDF</button>
        </div>
    </div>
</template>

<script setup>
import * as wjPdf from "@mescius/wijmo.pdf";
import * as wjMultirow from "@mescius/wijmo.grid.multirow";
import * as wjGridXlsx from "@mescius/wijmo.grid.xlsx";
import * as wjGridPdf from "@mescius/wijmo.grid.pdf";
import { getOrderDetail, generateLayoutDef } from "./data";
import { ref } from "vue";

const data = ref(getOrderDetail(5));
const layoutDefinition = ref(generateLayoutDef());
const orderDetail = ref(null);

function onExportXlsxClick() {
    wjGridXlsx.FlexGridXlsxConverter.saveAsync(orderDetail.value, null, "OrderDetail.xlsx");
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
                wjPdf.saveBlob(args.blob, "OrderDetail.pdf");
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

    wjGridPdf.FlexGridPdfConverter.draw(orderDetail.value, doc, null, null, settings);
    doc.end();
}

function initialized(orderDetailref) {
    orderDetail.value = orderDetailref;
}
</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}

#orderDetail .wj-alt:not(.wj-header):not(.wj-group):not(.wj-state-selected):not(.wj-state-multi-selected) {
    background-color: #C0FFC0;
}
</style>