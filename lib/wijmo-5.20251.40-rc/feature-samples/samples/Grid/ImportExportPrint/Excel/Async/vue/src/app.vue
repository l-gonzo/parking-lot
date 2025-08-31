<template>
    <main class="container-fluid">
        <div class="row">
            <!-- the grid -->
            <wj-flex-grid :itemsSource="data" :initialized="initializeFlexSheet" :formatItem="formatItem">
                <wj-flex-grid-column header="ID" binding="id"></wj-flex-grid-column>
                <wj-flex-grid-column header="Start Date" binding="start" format="d"></wj-flex-grid-column>
                <wj-flex-grid-column header="End Date" binding="end" format="d"></wj-flex-grid-column>
                <wj-flex-grid-column header="Country" binding="country"></wj-flex-grid-column>
                <wj-flex-grid-column header="Product" binding="product"></wj-flex-grid-column>
                <wj-flex-grid-column header="Color" binding="color" :width="70"></wj-flex-grid-column>
                <wj-flex-grid-column header="Amount" binding="amount" format="c" aggregate="Sum"></wj-flex-grid-column>
                <wj-flex-grid-column header="Pending" binding="amount2" format="c2"
                    aggregate="Sum"></wj-flex-grid-column>
                <wj-flex-grid-column header="Discount" binding="discount" format="p1"
                    aggregate="Avg"></wj-flex-grid-column>
                <wj-flex-grid-column header="Active" binding="active" :width="170"></wj-flex-grid-column>
            </wj-flex-grid>
        </div>
        <div class="row">
            <div class="col-md-6 col-xs-12">
                <div class="form-inline well well-lg">
                    <input type="file" class="form-control" style="width: 250px;" id="importFile"
                        accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel.sheet.macroEnabled.12">
                    <button @click="load()" class="btn btn-default">Import</button>
                    <div class="checkbox">
                        <label>
                            <input v-model="includeColumnHeader" type="checkbox"> Include Column Header
                        </label>
                    </div>
                </div>
            </div>
            <div class="col-md-6 col-xs-12">
                <div class="form-inline well well-lg">
                    <button @click="save()" class="btn btn-default">Export</button>
                    <div class="checkbox">
                        <label>
                            <input v-model="includeColumnHeader" type="checkbox"> Include Column Header
                        </label>
                    </div>
                    <div class="checkbox">
                        <label>
                            <input v-model="customContent" @click="customContentClick($event)" type="checkbox"> Custom
                            Cell Content
                        </label>
                    </div>
                </div>
            </div>
        </div>
    </main>
</template>

<script setup>
import { getProductOrders } from "./data";
import * as wjcCore from "@mescius/wijmo";
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcXlsx from "@mescius/wijmo.xlsx";
import * as wjcGridXlsx from "@mescius/wijmo.grid.xlsx";
import * as gridPdf from "@mescius/wijmo.grid.pdf";
import { ref } from "vue";

const data = ref(getProductOrders(500));
const includeColumnHeader = ref(false);
const customContent = ref(false);
const flex = ref(null);

function initializeFlexSheet(flexref) {
    flex.value = flexref;

    let groupNames = ["Product", "Country", "Amount"],
        cv = flexref.collectionView;

    // start update
    cv.beginUpdate();

    // clear existing groups
    cv.groupDescriptions.clear();

    // add new groups
    for (let i = 0; i < groupNames.length; i++) {
        let propName = groupNames[i].toLowerCase();
        if (propName == "amount") {
            // group amounts in ranges
            // (could use the mapping function to group countries into continents,
            // names into initials, etc)
            let groupDesc = new wjcCore.PropertyGroupDescription(propName, (item, prop) => {
                let value = item[prop];
                if (value > 1000) return "Large Amounts";
                if (value > 100) return "Medium Amounts";
                if (value > 0) return "Small Amounts";
                return "Negative";
            });
            cv.groupDescriptions.push(groupDesc);
        } else if (propName) {
            // group other properties by their specific values
            let groupDesc = new wjcCore.PropertyGroupDescription(propName);
            cv.groupDescriptions.push(groupDesc);
        }
    }

    // done updating
    cv.endUpdate();
}

function save() {
    wjcGridXlsx.FlexGridXlsxConverter.saveAsync(
        flex.value,
        {
            includeColumnHeaders: includeColumnHeader.value,
            includeStyles: false,
            formatItem: customContent.value ? exportFormatItem : null,
        },
        "FlexGrid.xlsx",
    );
}

function load() {
    let fileInput = document.getElementById("importFile");
    if (fileInput.files[0]) {
        customContent.value = false;
        wjcGridXlsx.FlexGridXlsxConverter.loadAsync(flex.value, fileInput.files[0], { includeColumnHeaders: includeColumnHeader.value });
    }
}

function customContentClick(e) {
    flex.value.invalidate();
}

function formatItem(grid, e) {
    let panel = e.panel,
        r = e.row,
        c = e.col,
        cell = e.cell;

    if (panel.cellType === wjcGrid.CellType.Cell) {
        let binding = grid.columns[c].binding,
            row = grid.rows[r];

        if (row instanceof wjcGrid.GroupRow) {
            if (row.level <= 2) {
                if (binding === "active") {
                    cell.innerHTML = customContent.value ? "Amount/Pending: " + Math.round((grid.getCellData(r, "amount", false) / grid.getCellData(r, "amount2", false)) * 100) / 100 : "";
                }
            }
        } else {
            if (binding === "color") {
                cell.style.color = customContent.value ? grid.getCellData(r, c, true) : "";
            }
        }
    }
}

function exportFormatItem(args) {
    var p = args.panel,
        row = args.row,
        col = args.col,
        xlsxCell = args.xlsxCell;

    if (p.cellType === wjcGrid.CellType.Cell) {
        if (p.columns[col].binding === "color") {
            if (xlsxCell.value) {
                if (!xlsxCell.style.font) {
                    xlsxCell.style.font = {};
                }
                xlsxCell.style.font.color = xlsxCell.value.toLowerCase();
            }
        } else if (p.columns[col].binding === "active" && p.rows[row] instanceof wjcGrid.GroupRow) {
            let cell = args.getFormattedCell();
            xlsxCell.value = cell.textContent.trim();
            xlsxCell.style.hAlign = wjcXlsx.HAlign.Left;
        }
    }
}
</script>

<style>
.wj-flexgrid {
    height: 400px;
    margin: 6px 0;
}

.checkbox label input[type=checkbox] {
    margin-right: 5px;
}

.checkbox label {
    margin-right: 10px;
}

.btn {
    margin-right: 5px;
}
</style>