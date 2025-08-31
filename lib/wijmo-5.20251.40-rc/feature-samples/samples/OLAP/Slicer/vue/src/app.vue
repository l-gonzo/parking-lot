<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-6">
                <p>Slicer:</p>
                <wj-slicer id="sample-slicer" :field="fldDate" :initialized="initialSlicer"></wj-slicer>
            </div>
            <div class="col-sm-6">
                <p>
                    Amount spent by each buyer.
                </p>
                <wj-pivot-grid :items-source="ng"></wj-pivot-grid>
            </div>
        </div>
        <p>
            You can customize the <b>Slicer</b> control to hide or show
            a header, and to hide or show checkboxes next to each item:
        </p>
        <label>
            Show Header
            <input id="showHeader" type="checkbox" checked v-on:click="onShowHeaderClick">
        </label>
        <br />
        <label>
            Show Checkboxes
            <input id="showCheckboxes" type="checkbox" v-on:click="onShowCheckboxesClick">
        </label>
        <p>
            If you change the <b>format</b> property of the field
            being filtered by the <b>Slicer</b>, the value list
            is updated automatically:
        </p>
        <button class="btn btn-primary" id="editfield" v-on:click="onEditFieldClick">
            Edit Date Field...
        </button>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref } from "vue";

const ng = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(1000), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer"], // by buyer
        filterFields: ["Date"], // filter
    }),
);
const fldAmount = ref({});
const fldDate = ref({});
const slicer = ref(null);

fldAmount.value = ng.value.fields.getField('Amount'),
    fldDate.value = ng.value.fields.getField('Date');
fldAmount.value.format = 'c0';
fldDate.value.format = 'MMMM yyyy';

function initialSlicer(slicerref) {
    slicer.value = slicerref;
}

function onShowHeaderClick(e) {
    slicer.value.showHeader = e.target.checked;
}

function onShowCheckboxesClick(e) {
    slicer.value.showCheckboxes = e.target.checked;
}

function onEditFieldClick(e) {
    ng.value.editField(slicer.value.field);
}
</script>

<style>
.wj-pivotgrid {
    max-height: 300px;
}

#sample-slicer {
    display: block;
    max-height: 200px;
    margin: 12px;
}

body {
    margin-bottom: 48px;
}
</style>