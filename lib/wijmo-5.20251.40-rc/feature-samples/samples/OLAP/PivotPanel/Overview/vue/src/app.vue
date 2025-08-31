<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-5">
                <p>
                    Drag and drop fields to build views:
                </p>
                <wj-pivot-panel id="sample-panel" :items-source="ngPanel"></wj-pivot-panel>
                <p>
                    For example, drag the "Buyer" field from the "Rows" list
                    to the "Columns" list.
                </p>
            </div>
            <div class="col-sm-7">
                <p>
                    Summary for the current view definition:
                </p>
                <wj-pivot-grid :items-source="ngPanel"></wj-pivot-grid>
                <wj-pivot-chart :items-source="ngPanel" :show-title="false" show-legend="Auto"></wj-pivot-chart>
            </div>
        </div>
        <p>
            View definitions can be saved and restored using the
            PivotEngine's <b>viewDefinition</b> property:
        </p>
        <button id="saveView" class="btn btn-default" v-on:click="onSaveViewClick">
            Save View
        </button>
        <button id="restoreView" class="btn btn-default" v-on:click="onRestoreViewClick">
            Restore View
        </button>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const ngPanel = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer", "Type"], // summarize amounts
    }),
);

onMounted(function () {
    ngPanel.value.fields.getField("Amount").format = "c0";
});

function onSaveViewClick() {
    if (ngPanel.value.isViewDefined) {
        localStorage.viewDefinition = ngPanel.value.viewDefinition;
    }
}

function onRestoreViewClick() {
    if (localStorage.viewDefinition) {
        ngPanel.value.viewDefinition = localStorage.viewDefinition;
    }
}
</script>

<style>
.wj-pivotchart .wj-flexchart {
    border: none;
    height: 300px;
}

#sample-panel {
    background: #eee;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

.wj-pivotpanel .wj-flexgrid {
    background: inherit;
}

body {
    margin-bottom: 24pt;
}
</style>