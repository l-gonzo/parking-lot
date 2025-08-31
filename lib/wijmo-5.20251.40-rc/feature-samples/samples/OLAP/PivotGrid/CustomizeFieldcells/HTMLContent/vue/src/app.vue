<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-5">
                <wj-pivot-panel :items-source="ng"></wj-pivot-panel>
            </div>
            <div class="col-sm-7">
                <wj-pivot-grid :items-source="ng"></wj-pivot-grid>
            </div>
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const ng = ref(
    new wjcOlap.PivotEngine({
        itemsSource: getData(), // raw data
        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Buyer", "Type"], // summarize amounts
    }),
);

onMounted(function () {
    ng.value.fields.getField("Amount").format = "c0";
    ng.value.fields.getField("Buyer").isContentHtml = true;
    ng.value.fields.getField("Type").isContentHtml = true;
});
</script>

<style>
.initial {
    color: white;
    background: #707070;
    font-weight: 900;
    border-radius: 4px;
    padding: 2px;
    transform: scale(1.5, 1);
    margin-right: 5px;
}
</style>