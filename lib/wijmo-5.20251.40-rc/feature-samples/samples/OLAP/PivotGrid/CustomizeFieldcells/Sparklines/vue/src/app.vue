<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-5">
                <wj-pivot-panel :itemsSource="ng"></wj-pivot-panel>
            </div>
            <div class="col-sm-7">
                <wj-pivot-grid :itemsSource="ng" :isReadOnly=true :formatItem="formatItem"></wj-pivot-grid>
            </div>
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcCore from "@mescius/wijmo";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref } from "vue";

const maxSparkLength = 25;

const ng = ref(
    new wjcOlap.PivotEngine({
        autoGenerateFields: false,
        itemsSource: getData(1000),
        showColumnTotals: "Subtotals",
        showRowTotals: "Subtotals",
        fields: [
            { binding: "product", header: "Product", width: 100 },
            { binding: "date", header: "Date", format: 'yyyy "Q"q', width: 100 },
            { binding: "sales", header: "Sales", format: "n0", width: 100 },
            { binding: "sales", header: "Sparklines", width: 100 },
            { binding: "sales", header: "Sparkbars", width: 100 },
        ],

        rowFields: ["Date"],
        columnFields: ["Product"],
        valueFields: ["Sales", "Sparklines", "Sparkbars"],
    }),
);

function formatItem(s, e) {
    // we want value fields in the cells panel
    let ng = s.engine;
    if (e.panel == s.cells && ng.valueFields.length) {
        // we want the 'Sparklines' and 'Sparkbars' value fields
        let field = ng.valueFields[e.col % ng.valueFields.length],
            item = s.rows[e.row].dataItem,
            binding = s.columns[e.col].binding,
            spark = field.header.match(/Sparklines|Sparkbars/) != null;

        // add/remove spark class
        wjcCore.toggleClass(e.cell, "spark", spark);

        // add sparklines
        if (spark) {
            // if we have the data, show it
            if (item.sparkData) {
                let data = item.sparkData,
                    delta = data[data.length - 1] - data[0];
                e.cell.innerHTML = field.header == "Sparklines" ? _getSparklines(item.sparkData) : _getSparkbars(item.sparkData);
                wjcCore.toggleClass(e.cell, "spark-up", delta > 0);
                wjcCore.toggleClass(e.cell, "spark-down", delta < 0);
            }

            // we don't have the data yet, so go get it
            if (!item.sparkData) {
                e.cell.innerHTML = "";
                setTimeout(() => {
                    let detail = ng.getDetail(item, binding),
                        len = detail.length;
                    if (len > maxSparkLength) {
                        detail = detail.slice(len - maxSparkLength);
                    }
                    item.sparkData = detail.map((dataItem) => dataItem.sales);
                    s.invalidate(); // invalidate to show the sparlines
                });
            }
        }
    }
}

// generate sparklines as SVG
function _getSparklines(data) {
    if (!data.length) {
        return "";
    }
    let svg = '<svg width="100%" height="100%">',
        min = Math.min.apply(Math, data),
        max = Math.max.apply(Math, data),
        x1 = 0,
        y1 = _scaleY(data[0], min, max);
    for (let i = 1; i < data.length; i++) {
        let x2 = Math.round((i / (data.length - 1)) * 100),
            y2 = _scaleY(data[i], min, max);
        svg += `<line x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%" />`;
        x1 = x2;
        y1 = y2;
    }
    svg += "</svg>";
    return svg;
}

function _getSparkbars(data) {
    if (!data.length) {
        return "";
    }
    let svg = '<svg width="100%" height="100%">',
        min = Math.min.apply(Math, data),
        max = Math.max.apply(Math, data),
        base = Math.min(max, Math.max(min, 0)),
        basey = _scaleY(base, min, max),
        w = Math.round(100 / data.length) - 2;
    for (let i = 0; i < data.length; i++) {
        let x = i * Math.round(100 / data.length) + 1,
            y = _scaleY(data[i], min, max);
        svg += `<rect x="${x}%" width="${w}%" y="${Math.min(y, basey)}%" height="${Math.abs(y - basey)}%" />`;
    }
    svg += `<rect x="0%" width="100%" height="1" y="${basey}%" opacity="0.5" />`;
    svg += "</svg>";
    return svg;
}

function _scaleY(value, min, max) {
    return min === max ? 0 : 100 - Math.round(((value - min) / (max - min)) * 100);
}
</script>

<style>
.wj-pivotgrid {
    max-height: 400px;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

.wj-pivotgrid .wj-cell.spark {
    padding: 8px;
    overflow: visible;
}

.wj-pivotgrid .wj-cell.spark svg {
    overflow: visible;
    stroke: currentColor;
    fill: currentColor;
}

.wj-pivotgrid .wj-cell.spark.spark-up svg {
    color: #009000;
    /* green for up */
}

.wj-pivotgrid .wj-cell.spark.spark-down svg {
    color: #d00000;
    /* red for down */
}

body {
    margin-bottom: 48pt;
}
</style>