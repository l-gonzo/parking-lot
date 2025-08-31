<template>
    <main class="container-fluid">
        <!-- Export button -->
        <button class="btn btn-default" v-on:click="exportPDF">Export</button>

        <!-- FlexGrid -->
        <wj-flex-grid class="grid" :autoGenerateColumns=false selectionMode="ListBox" headersVisibility="All"
            :itemsSource="data" :initialized="initializeGrid">
            <wj-flex-grid-column header="ID" binding="id"></wj-flex-grid-column>
            <wj-flex-grid-column header="Country" binding="country"></wj-flex-grid-column>
            <wj-flex-grid-column header="Product" binding="product"></wj-flex-grid-column>
            <wj-flex-grid-column header="Color" binding="color" :isReadOnly="true"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import * as gridPdf from "@mescius/wijmo.grid.pdf";
import * as grid from "@mescius/wijmo.grid";
import { ref } from "vue";

const data = ref(getData(5));
const flexGrid = ref(null);

function initializeGrid(ctl) {
    flexGrid.value = ctl;
}

function exportPDF() {
    gridPdf.FlexGridPdfConverter.export(flexGrid.value, "FlexGrid.pdf", {
        maxPages: 10,
        documentOptions: {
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
        },
        styles: {
            cellStyle: {
                backgroundColor: "#ffffff",
                borderColor: "#c6c6c6",
            },
            altCellStyle: {
                backgroundColor: "#f9f9f9",
            },
            groupCellStyle: {
                backgroundColor: "#dddddd",
            },
            headerCellStyle: {
                backgroundColor: "#eaeaea",
            },
        },
        formatItem: (args) => {
            if (args.panel.cellType === grid.CellType.RowHeader) {
                args.data = (args.row + 1).toString();
            } else {
                if (args.panel.cellType === grid.CellType.Cell && args.panel.columns[args.col].binding === "color") {
                    args.style.backgroundColor = args.data;
                }
            }
        },
    });
}
</script>

<style>
body {
    margin-bottom: 24px;
}

.grid {
    margin-top: 20px;
    height: 200px;
}
</style>