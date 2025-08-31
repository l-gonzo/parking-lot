<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-6">
                <p>
                    Drag and drop fields to build views:
                </p>
                <wj-pivot-panel :items-source="ngCube"></wj-pivot-panel>
            </div>
            <div class="col-sm-6">
                <p>
                    Summary for the current view definition:
                </p>
                <wj-pivot-grid :items-source="ngCube"></wj-pivot-grid>
            </div>
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { ref } from "vue";

const ngCube = ref(
    new wjcOlap.PivotEngine({
        // connect to ComponentOne Data Service
        itemsSource: "https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/dataengine/complex10",

        // build default view
        valueFields: ["Sales", "Downloads"],
        rowFields: ["Country", "Product"],
    }),
);
</script>

<style>
.wj-flexgrid {
    max-height: 400px;
}

body {
    margin-bottom: 24pt;
}
</style>