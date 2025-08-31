<template>
    <div class="container-fluid">
        <div id="buttons" class="buttons" v-on:click="onButtonClick">
            <button id="basic" class="btn btn-success">
                Quarterly/Platform View
            </button>
            <button id="region" class="btn btn-success">
                Regional View
            </button>
            <button id="agent-product" class="btn btn-success">
                Agent/Product View
            </button>
            <button id="quarter-month" class="btn btn-success">
                Quarterly/Monthly View
            </button>
        </div>

        <p>
            Use these buttons to save and load views:
        </p>
        <div class="buttons">
            <button id="save" class="btn btn-primary" v-on:click="onSaveClick">
                Save View
            </button>
            <button id="load" class="btn btn-primary" v-on:click="onLoadClick">
                Load View
            </button>
        </div>

        <div class="row">
            <div class="col-sm-6">
                <p>
                    Use the <b>PivotPanel</b> control to edit the view:
                </p>
                <wj-pivot-panel :items-source="ng"></wj-pivot-panel>
            </div>
            <div class="col-sm-6">
                <p>
                    Use the <b>PivotGrid</b> control to see the results:
                </p>
                <wj-pivot-grid :items-source="ng"></wj-pivot-grid>
            </div>
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref } from "vue";

const ng = ref(
    new wjcOlap.PivotEngine({
        autoGenerateFields: false, // turn off auto-generation
        itemsSource: getData(10000),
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

        rowFields: ["Quarter"],
        columnFields: ["Platform"],
        valueFields: ["Sales", "Downloads", "Revenue"],
    }),
);

function onSaveClick() {
    localStorage.viewDefinition = ng.value.viewDefinition;
}

function onLoadClick() {
    if (localStorage.viewDefinition) {
        ng.value.viewDefinition = localStorage.viewDefinition;
    }
}

function onButtonClick(e) {
    var ngVal = ng.value;
    switch (e.target.id) {
        case "basic":
            ngVal.rowFields.clear();
            ngVal.columnFields.clear();
            ngVal.valueFields.clear();
            ngVal.rowFields.push("Quarter");
            ngVal.columnFields.push("Platform");
            ngVal.valueFields.push("Sales", "Downloads", "Revenue");
            break;
        //
        case "region":
            ngVal.rowFields.clear();
            ngVal.columnFields.clear();
            ngVal.valueFields.clear();
            ngVal.rowFields.push("Quarter", "Region");
            ngVal.valueFields.push("Sales", "Downloads", "Revenue");
            break;
        //
        case "agent-product":
            ngVal.rowFields.clear();
            ngVal.columnFields.clear();
            ngVal.valueFields.clear();
            ngVal.rowFields.push("Quarter", "Agent");
            ngVal.columnFields.push("Platform", "Product");
            ngVal.valueFields.push("Sales", "Downloads", "Revenue");
            break;
        //
        case "quarter-month":
            ngVal.rowFields.clear();
            ngVal.columnFields.clear();
            ngVal.valueFields.clear();
            ngVal.rowFields.push("Quarter", "Month");
            ngVal.valueFields.push("Sales", "Downloads", "Revenue");
            break;
    }
}
</script>

<style>
.buttons {
    display: flex;
    margin-bottom: 12px;
}

.buttons .btn {
    margin: 6px;
    white-space: normal;
}

body {
    margin-bottom: 36pt;
}
</style>