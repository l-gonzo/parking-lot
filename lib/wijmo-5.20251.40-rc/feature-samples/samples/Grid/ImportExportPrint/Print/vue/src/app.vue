<template>
    <main class="container-fluid">
        <button class="btn btn-default" @click="printDoc()">Print with PrintDocument</button>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="initialized"></wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import * as wjcCore from "@mescius/wijmo";
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

const data = ref(getData());
const flex = ref(null);

function initialized(flexref) {
    flex.value = flexref;
}

function printDoc() {
    // create PrintDocument
    let doc = new wjcCore.PrintDocument({
        title: "PrintDocument Test",
        copyCss: false, // prevent cross-origin issues in jsfiddle
    });

    // add CSS explicitly (since we can't use copyCss in jsfiddle)
    doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
    doc.append('<link href="https://cdn.mescius.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');

    // add some simple text
    doc.append("<h1>Printing Example</h1>");
    doc.append("<p>This document was created using the <b>PrintDocument</b> class.</p>");

    // add a printer-friendly version of a FlexGrid to the document
    doc.append("<p>Here's a FlexGrid rendered as a table:</p>");
    let tbl = renderTable(flex.value);
    doc.append(tbl);

    // print the document
    doc.print();
}

function renderTable() {
    // start table
    let tbl = "<table>";

    // headers
    if (flex.value.headersVisibility & wjcGrid.HeadersVisibility.Column) {
        tbl += "<thead>";
        for (let r = 0; r < flex.value.columnHeaders.rows.length; r++) {
            tbl += renderRow(flex.value.columnHeaders, r);
        }
        tbl += "</thead>";
    }

    // body
    tbl += "<tbody>";
    for (let r = 0; r < flex.value.rows.length; r++) {
        tbl += renderRow(flex.value.cells, r);
    }
    tbl += "</tbody>";

    // done
    tbl += "</table>";
    return tbl;
}

function renderRow(panel, r) {
    let tr = "",
        row = panel.rows[r];
    if (row.renderSize > 0) {
        tr += "<tr>";
        for (let c = 0; c < panel.columns.length; c++) {
            let col = panel.columns[c];
            if (col.renderSize > 0) {
                // get cell style, content
                let style = "width:" + col.renderSize + "px;" + "text-align:" + col.getAlignment() + ";" + "padding-right: 6px";
                let content = panel.getCellData(r, c, true);
                if (!row.isContentHtml && !col.isContentHtml) {
                    content = wjcCore.escapeHtml(content);
                }

                // add cell to row
                if (panel.cellType == wjcGrid.CellType.ColumnHeader) {
                    tr += '<th style="' + style + '">' + content + "</th>";
                } else {
                    // show boolean values as checkboxes
                    let raw = panel.getCellData(r, c, false);
                    if (raw === true) {
                        content = "&#9745;";
                    } else if (raw === false) {
                        content = "&#9744;";
                    }
                    tr += '<td style="' + style + '">' + content + "</td>";
                }
            }
        }
        tr += "</tr>";
    }
    return tr;
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin: 10px 0;
}

body {
    margin-bottom: 20pt;
}
</style>