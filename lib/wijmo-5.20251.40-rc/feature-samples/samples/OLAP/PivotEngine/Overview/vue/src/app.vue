<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-5">
                <p>Raw data:</p>
                <wj-flex-grid :items-source="ng.collectionView"></wj-flex-grid>
            </div>
            <div class="col-sm-7">
                <p>
                    Sales, downloads, and revenue per quarter.
                </p>
                <wj-pivot-grid :items-source="ng"></wj-pivot-grid>
            </div>
        </div>
        <p>
            The view is live. If you edit the raw data, the summary
            view is automatically updated.
        </p>
        <p>
            The pivot grid shows how much each region contributed
            to sales, downloads, and revenue per quarter. If you
            double-click any cell, you will see a detail dialog
            showing the items that make up the total.
        </p>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref } from "vue";

const ng = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(10000), // raw data
        showRowTotals: "Subtotals",
        fields: [
            { binding: "date", header: "Quarter", format: '"Q"q yyyy' },
            { binding: "date", header: "Month", format: "MMMM" },
            { binding: "agent", header: "Agent" },
            { binding: "region", header: "Region" },
            { binding: "platform", header: "Platform" },
            { binding: "product", header: "Product" },
            { binding: "sales", header: "Sales", format: "c2" },
            { binding: "downloads", header: "Downloads", format: "n0" },
            { binding: "revenue", header: "Revenue", format: "c2" },
        ],

        rowFields: ["Quarter", "Region"],
        columnFields: ["Platform", "Product"],
        valueFields: ["Sales", "Downloads", "Revenue"],
    }),
);
</script>

<style>
.wj-flexgrid {
    height: 300px;
}

body {
    margin-bottom: 24pt;
}
</style>