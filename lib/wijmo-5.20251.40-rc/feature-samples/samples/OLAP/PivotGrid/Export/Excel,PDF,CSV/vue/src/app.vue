<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-5">
                <wj-pivot-panel :items-source="ng"></wj-pivot-panel>
            </div>
            <div class="col-sm-7">
                <wj-pivot-grid :items-source="ng" :initialized="initializePivotGrid"></wj-pivot-grid>
            </div>
        </div>
        <p>
            Export grid to
            <button id="xlsx" class="btn btn-primary" @click="exportGrid('csv')">
                CSV
            </button>
            <button id="xlsx" class="btn btn-primary" @click="exportGrid('xlsx')">
                XLSX
            </button>
            <button id="pdf" class="btn btn-primary" @click="exportGrid('pdf')">
                PDF
            </button>
            <button id="pdfdoc" class="btn btn-primary" @click="exportGrid('pdfdoc')">
                PDF Document
            </button>
        </p>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import * as wjcGridXlsx from "@mescius/wijmo.grid.xlsx";
import * as wjcGridPdf from "@mescius/wijmo.grid.pdf";
import * as wjcPdf from "@mescius/wijmo.pdf";
import { CellRange } from "@mescius/wijmo.grid";
import { saveFile } from "@mescius/wijmo";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const ng = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(1000), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer", "Type"], // by buyer and Type
        showRowTotals: "Subtotals",
        showColumnTotals: "Subtotals",
    }),
);
const pivotGrid = ref(null);

onMounted(function () {
    ng.value.fields.getField("Amount").format = "c0";
    ng.value.fields.getField("Date").format = "yyyy";
});

function initializePivotGrid(pivotGridref) {
    pivotGrid.value = pivotGridref;
}

function exportGrid(docType) {
    if (docType === "csv") {
        let grid = pivotGrid.value,
            rng = new CellRange(0, 0, grid.rows.length - 1, grid.columns.length - 1),
            csv = grid.getClipString(rng, true, true, true); // save CSV with column and row headers
        saveFile(csv, "PivotGrid.csv");
    } else if (docType === "xlsx") {
        // create book with current view
        let book = wjcGridXlsx.FlexGridXlsxConverter.saveAsync(pivotGrid.value, {
            includeColumnHeaders: true,
            includeRowHeaders: true,
        });
        book.sheets[0].name = "PivotGrid";

        // save the book
        book.saveAsync("PivotGrid.xlsx");
    } else if (docType === "pdf") {
        wjcGridPdf.FlexGridPdfConverter.export(pivotGrid.value, "PivotGrid.pdf", {
            maxPages: 10,
            scaleMode: wjcGridPdf.ScaleMode.PageWidth,
            documentOptions: {
                compress: true,
                header: { declarative: { text: "\t&[Page] of &[Pages]" } },
                footer: { declarative: { text: "\t&[Page] of &[Pages]" } },
                info: { author: "MESCIUS", title: "PivotGrid" },
            },
            styles: {
                cellStyle: { backgroundColor: "#ffffff", borderColor: "#c6c6c6" },
                altCellStyle: { backgroundColor: "#f9f9f9" },
                groupCellStyle: { backgroundColor: "#dddddd" },
                headerCellStyle: { backgroundColor: "#eaeaea" },
            },
        });
    } else if (docType === "pdfdoc") {
        // create the document
        let doc = new wjcPdf.PdfDocument({
            compress: true,
            header: { declarative: { text: "\t&[Page]\\&[Pages]" } },
            ended: (sender, args) => {
                wjcPdf.saveBlob(args.blob, "PivotGridDoc.pdf");
            },
        });

        // add some content
        doc.drawText("This is a PivotGrid control:");

        // add the grid (400pt wide)
        wjcGridPdf.FlexGridPdfConverter.draw(pivotGrid.value, doc, 400);

        // finish document
        doc.end();
    }
}
</script>

<style>
.wj-pivotgrid {
    max-height: 400px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

body {
    margin-bottom: 48pt;
}
</style>