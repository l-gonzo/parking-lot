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
import * as wjCore from "@mescius/wijmo";
import * as wjGrid from "@mescius/wijmo.grid";
import * as wjPdf from "@mescius/wijmo.pdf";
import * as wjGridXlsx from "@mescius/wijmo.grid.xlsx";
import * as wjGridPdf from "@mescius/wijmo.grid.pdf";
import { getPurchaseSlip, generateLayoutDef } from "./data";
import { ref, onMounted } from "vue";

const data = ref(getPurchaseSlip());
const layoutDefinition = ref(generateLayoutDef());
const purchaseSlip = ref(null);
const cv = ref(null);

onMounted(function () {
    purchaseSlip.value.columnFooters.rows.push(new wjGrid.Row());
    purchaseSlip.value.columnFooters.setCellData(0, 3, "Summary");
    purchaseSlip.value.columnFooters.setCellData(0, 6, "Amount Summary");
    cv.value = purchaseSlip.value.collectionView;
    _updateSummary();
    cv.value.collectionChanged.addHandler((sender, e) => {
        let quantity, unitCost;

        if (e.action === wjCore.NotifyCollectionChangedAction.Change && !!e.item) {
            quantity = +e.item.quantity;
            unitCost = +e.item.unitCost;
            if (!isNaN(quantity) && !isNaN(unitCost)) {
                e.item.cost = quantity * unitCost;
                e.item.price = e.item.cost * 1.35;
                _updateSummary();
            }
        }
    });
});

function initSlip(purchaseSlipref) {
    purchaseSlip.value = purchaseSlipref;
}

function onExportXlsxClick() {
    wjGridXlsx.FlexGridXlsxConverter.saveAsync(purchaseSlip.value, null, "PurchaseSlip.xlsx");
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
                wjPdf.saveBlob(args.blob, "PurchaseSlip.pdf");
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

    wjGridPdf.FlexGridPdfConverter.draw(purchaseSlip.value, doc, null, null, settings);
    doc.end();
}

function _updateSummary() {
    let qtySum = wjCore.getAggregate(wjCore.Aggregate.Sum, cv.value.items, "quantity"),
        costSum = wjCore.getAggregate(wjCore.Aggregate.Sum, cv.value.items, "cost"),
        priceSum = wjCore.getAggregate(wjCore.Aggregate.Sum, cv.value.items, "price");

    purchaseSlip.value.columnFooters.setCellData(0, 4, qtySum);
    purchaseSlip.value.columnFooters.setCellData(0, 7, wjCore.Globalize.format(costSum, "c2"));
    purchaseSlip.value.columnFooters.setCellData(0, 8, wjCore.Globalize.format(priceSum, "c2"));
}
</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}
</style>