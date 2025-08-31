<template>
    <main class="container-fluid">
        <!-- Export settings -->
        <div class="panel-group">
            <div class="panel panel-default">
                <div class="panel-heading">
                    <h4 class="panel-title">
                        Export Settings
                    </h4>
                </div>
                <div class="panel-body">
                    <ul class="list-inline">
                        <li>
                            <wj-menu :value="scaleMode" :header="'Scale mode'" :itemClicked="selectScaleMode">
                                <wj-menu-item :value="ScaleModeEnum.ActualSize">ActualSize</wj-menu-item>
                                <wj-menu-item :value="ScaleModeEnum.PageWidth">PageWidth</wj-menu-item>
                                <wj-menu-item :value="ScaleModeEnum.SinglePage">SinglePage</wj-menu-item>
                            </wj-menu>
                        </li>
                        <li>
                            <wj-menu :value="orientation" :header="'Orientation'" :itemClicked="selectOrientation">
                                <wj-menu-item :value="PdfPageOrientationEnum.Portrait">Portrait</wj-menu-item>
                                <wj-menu-item :value="PdfPageOrientationEnum.Landscape">Landscape</wj-menu-item>
                            </wj-menu>
                        </li>
                        <li>
                            <wj-menu :value="exportMode" :header="'Export mode'" :itemClicked="selectExportMode">
                                <wj-menu-item :value="ExportModeEnum.All">All</wj-menu-item>
                                <wj-menu-item :value="ExportModeEnum.Selection">Selection</wj-menu-item>
                            </wj-menu>
                        </li>
                    </ul>
                </div>
            </div>
        </div>

        <!-- Export button -->
        <button class="btn btn-default" @click="exportPDF">Export</button>

        <!-- FlexGrid -->
        <wj-flex-grid class="grid" :autoGenerateColumns=false selectionMode="ListBox" headersVisibility="All"
            :itemsSource="data" :initialized="initializeGrid">
            <wj-flex-grid-column header="ID" binding="id"></wj-flex-grid-column>
            <wj-flex-grid-column header="Start Date" binding="start" format="d"></wj-flex-grid-column>
            <wj-flex-grid-column header="End Date" binding="end" format="d"></wj-flex-grid-column>
            <wj-flex-grid-column header="Country" binding="country"></wj-flex-grid-column>
            <wj-flex-grid-column header="Product" binding="product"></wj-flex-grid-column>
            <wj-flex-grid-column header="Amount" binding="amount" format="c" aggregate="Sum"></wj-flex-grid-column>
            <wj-flex-grid-column header="Color" binding="color"></wj-flex-grid-column>
            <wj-flex-grid-column header="Pending" binding="amount2" format="c2"></wj-flex-grid-column>
            <wj-flex-grid-column header="Discount" binding="discount" format="p1"></wj-flex-grid-column>
            <wj-flex-grid-column header="Active" binding="active"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import * as wijmo from "@mescius/wijmo";
import * as grid from "@mescius/wijmo.grid";
import * as pdf from "@mescius/wijmo.pdf";
import * as gridPdf from "@mescius/wijmo.grid.pdf";
import { ref, onMounted } from "vue";

const data = ref(getData(25));
const ScaleModeEnum = ref(gridPdf.ScaleMode);
const ExportModeEnum = ref(gridPdf.ExportMode);
const OrientationEnum = ref(gridPdf.PdfPageOrientation);
const selectedOrientation = ref("PdfPageOrientationEnum.Portrait");
const PdfPageOrientationEnum = ref(pdf.PdfPageOrientation);
const scaleMode = ref(gridPdf.ScaleMode.ActualSize);
const exportMode = ref(gridPdf.ExportMode.All);
const orientation = ref(pdf.PdfPageOrientation.Portrait);
const flexGrid = ref(null);

onMounted(function () {
    if (flexGrid.value) {
        _applyGroupBy(flexGrid.value);
    }
});

function initializeGrid(ctl) {
    flexGrid.value = ctl;
}

function selectScaleMode(e) {
    scaleMode.value = e.selectedValue;
}

function selectOrientation(e) {
    orientation.value = e.selectedValue;
}

function selectExportMode(e) {
    exportMode.value = e.selectedValue;
}

function exportPDF() {
    gridPdf.FlexGridPdfConverter.export(flexGrid.value, "FlexGrid.pdf", {
        maxPages: 10,
        exportMode: exportMode.value,
        scaleMode: scaleMode.value,
        documentOptions: {
            pageSettings: {
                layout: orientation.value,
            },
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
    });
}

function _applyGroupBy(flexGrid) {
    let groupNames = ["Product", "Country", "Amount"];
    //
    // get the collection view, start update
    let cv = flexGrid.collectionView;
    cv.beginUpdate();
    //
    // clear existing groups
    cv.groupDescriptions.clear();
    //
    // add new groups
    for (let i = 0; i < groupNames.length; i++) {
        let propName = groupNames[i].toLowerCase();
        //
        if (propName == "amount") {
            // group amounts in ranges
            // (could use the mapping function to group countries into continents,
            // names into initials, etc)
            let groupDesc = new wijmo.PropertyGroupDescription(propName, (item, prop) => {
                let value = item[prop];
                if (value > 1000) return "Large Amounts";
                if (value > 100) return "Medium Amounts";
                if (value > 0) return "Small Amounts";
                return "Negative";
            });
            //
            cv.groupDescriptions.push(groupDesc);
        } else {
            if (propName) {
                // group other properties by their specific values
                let groupDesc = new wijmo.PropertyGroupDescription(propName);
                cv.groupDescriptions.push(groupDesc);
            }
        }
    }
    //
    // done updating
    cv.endUpdate();
}
</script>

<style>
body {
    margin-bottom: 24px;
}

.grid {
    margin-top: 20px;
    height: 300px;
}
</style>