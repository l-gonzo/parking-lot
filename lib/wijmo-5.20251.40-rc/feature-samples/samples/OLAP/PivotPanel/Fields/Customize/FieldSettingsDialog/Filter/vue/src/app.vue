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
        <p>
            You can also invoke the field editor programatically
            using the <b>PivotEngine's</b> <b>editField</b>
            method:
        </p>
        <button id="edit" class="btn btn-primary" v-on:click="onEditClick">
            Edit Amount Field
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
const field = ref(null);

onMounted(function () {
    field.value = ngPanel.value.fields.getField("Amount");
    field.value.format = "c0";
});

function onEditClick() {
    ngPanel.value.editField(field.value);
}
</script>

<style>
.wj-pivotchart .wj-flexchart {
  border: none;
  height: 300px;
}
#sample-panel {
	background: #eee;
	box-shadow: 0 10px 20px rgba(0,0,0,0.19), 0 6px 6px rgba(0,0,0,0.23);
}
#sample-panel .wj-flexgrid {
	background: inherit;
}

body {
  margin-bottom: 24pt;
}
</style>