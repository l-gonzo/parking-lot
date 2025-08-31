<template>
    <div class="container-fluid">
        <p>
            <button id="showDetail" class="btn btn-primary" v-on:click="onShowDetailClick">
                Show Detail Dialog
            </button>
        </p>
        <p>
            The grid exposes the detail dialog through its <b>detailDialog</b> property,
            which can be used to customize the dialog as shown in this example.
        </p>
        <p>
            <label>
                Custom Detail Dialog
                <input id="customDetails" type="checkbox" checked="checked">
            </label>
        </p>
        <wj-pivot-grid :items-source="ngFmt" :isReadOnly="true" :formatItem="formatItem"
            :initialized="initializePivotGrid" />
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcCore from "@mescius/wijmo";
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const ngFmt = ref(
    new wjcOlap.PivotEngine({
        autoGenerateFields: false,
        itemsSource: getData(10000),
        showColumnTotals: "GrandTotals",
        showRowTotals: "None",
        fields: [
            { binding: "product", header: "Product" },
            { binding: "date", header: "Date", format: 'yyyy "Q"q' },
            { binding: "sales", header: "Sales", format: "n0" },
            { binding: "sales", header: "Diff", format: "p0", showAs: "DiffRowPct" },
        ],

        rowFields: ["Date"],
        columnFields: ["Product"],
        valueFields: ["Sales", "Diff"],
    }),
);
const pivotGrid = ref(null);

onMounted(function () {
    let detailDialog = pivotGrid.value.detailDialog;
    let detailGridHost = detailDialog.hostElement.querySelector(".wj-flexgrid");
    let detailGrid = wjcCore.Control.getControl(detailGridHost);
    let customDetails = document.getElementById("customDetails");

    // format cells in the detail grid
    detailGrid.formatItem.addHandler((s, e) => {
        if (e.panel == s.cells && customDetails.checked) {
            let large = false,
                small = false,
                val = s.getCellData(e.row, e.col, false);
            switch (s.columns[e.col].binding) {
                case "sales":
                    large = val > 18;
                    small = val < 16;
                    break;
                case "downloads":
                    large = val > 80;
                    small = val < 60;
                    break;
            }
            wjcCore.toggleClass(e.cell, "large-value", large);
            wjcCore.toggleClass(e.cell, "small-value", small);
        }
    });

    // customize dialog content when showing it
    detailDialog.showing.addHandler((s) => {
        if (customDetails.checked) {
            // customize summary info above the grid
            // the default format is this:
            // Row: <b>{rowHeader}</b></br>
            // Column: <b>{columnHeader}</b><br>
            // {cellHeader}: <b>{cellValue}</b>
            let summary = s.hostElement.querySelector(".wj-summary"),
                fmt = "Details for <b>{columnHeader}</b> on " + "<b>{rowHeader}</b>: <b>{cellHeader}</b> is " + "<b>{cellValue}</b>";
            summary.innerHTML = wjcCore.format(fmt, s);

            // sort detail grid by date
            let sds = detailGrid.collectionView.sortDescriptions;
            sds.clear();
            sds.push(new wjcCore.SortDescription("date", false));
        }
    });
});

function initializePivotGrid(pivotGridref) {
    pivotGrid.value = pivotGridref;
}

function formatItem(s, e) {
    // we are interested in the cells panel
    if (e.panel == s.cells) {
        // remove color by default
        let color = "";

        // format diff columns if custom formatting is on
        if (e.col % 2 == 1) {
            let value = s.getCellData(e.row, e.col, false),
                glyph = "circle",
                span = ' <span style="font-size:120%" class="wj-glyph-{glyph}"></span>';
            color = "#d8b400";
            if (value != null) {
                if (value < 0) {
                    // negative variation
                    color = "#9f0000";
                    glyph = "down";
                } else if (value > 0.05) {
                    // positive variation
                    color = "#4c8f00";
                    glyph = "up";
                }
                e.cell.innerHTML += span.replace("{glyph}", glyph);
            }
        }

        // apply cell color
        e.cell.style.color = color;
    }
}

function onShowDetailClick() {
    let sel = pivotGrid.value.selection;
    if (sel.isValid) {
        pivotGrid.value.showDetail(sel.row, sel.col);
    } else {
        alert("Please select a cell in the PivotGrid first.");
    }
}
</script>

<style>
.wj-pivotgrid {
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

.wj-flexgrid .large-value {
    color: green;
}

.wj-flexgrid .small-value {
    color: red;
}

body {
    margin-bottom: 24pt;
}
</style>