<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-5">
                <p>
                    Drag and drop fields to build views:
                </p>
                <wj-pivot-panel id="sample-panel" :items-source="ngPanel"></wj-pivot-panel>
            </div>
            <div class="col-sm-7">
                <p>
                    Summary for the current view definition:
                </p>
                <wj-pivot-grid :items-source="ngPanel"></wj-pivot-grid>
            </div>
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const ngPanel = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(1000), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer", "Type"], // summarize amounts
    }),
);

onMounted(function () {
    ngPanel.value.fields.getField("Amount").format = "c0";
    let yearField = ngPanel.value.fields.getField("Date");
    yearField.header = "Year";
    yearField.format = "yyyy";
    let quarterField = new wjcOlap.PivotField(ngPanel.value, "date", "Quarter");
    quarterField.format = '"Q"q';
    ngPanel.value.fields.splice(1, 0, quarterField);
});
</script>

<style>
#sample-panel {
    background: #eee;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

#sample-panel .wj-flexgrid {
    background: inherit;
}

#sample-panel [wj-part=d-rows],
#sample-panel [wj-part=d-cols] {
    background: gold;
}

body {
    margin-bottom: 24pt;
}
</style>