<template>
    <div class="container-fluid">
        <wj-pivot-grid :items-source="ng"></wj-pivot-grid>
        <p>
            Change the value of the field's <b>showAs</b> property:
        </p>
        <wj-combo-box :items-source="showAsOptions" :textChanged="onTextChanged"></wj-combo-box>
        <p>
            <label>
                Show Period in columns
                <input id="periodInColumns" type="checkbox" v-on:click="onPeriodInColumns">
            </label>
        </p>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import * as wjcOlap from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const ng = ref(
    new wjcOlap.PivotEngine({
        autoGenerateFields: false, // turn off auto-generation
        fields: [
            // specify the fields we want (no date)
            { binding: "date", header: "Year", format: "yyyy" },
            { binding: "date", header: "Period", format: "MMM" },
            { binding: "buyer", header: "Person" },
            { binding: "type", header: "Category" },
            { binding: "amount", header: "Amount", format: "c0", aggregate: "Sum" },
            { binding: "amount", header: "Show As", format: "c0", aggregate: "Sum" },
        ],

        itemsSource: getData(1000), // raw data
        showRowTotals: "Subtotals",
        valueFields: ["Amount", "Show As"], // show amount spent
        rowFields: ["Year", "Period"], // by Year and Quarter
    }),
);
const showAsOptions = ref("NoCalculation,DiffRow,DiffRowPct,DiffCol,DiffColPct,PctGrand,PctRow,PctCol,RunTot,RunTotPct".split(","));
const fld = ref(null);

onMounted(function () {
    fld.value = ng.value.fields.getField("Show As");
});

function onTextChanged(combox) {
    fld.value.showAs = wjcOlap.ShowAs[combox.text];
    fld.value.format = combox.text.indexOf("Pct") > -1 ? "p0" : "c0";
}

function onPeriodInColumns(e) {
    // let list = e.target.checked ? this.ng.columnFields : this.ng.rowFields;
    if (e.target.checked) {
        ng.value.columnFields.push("Period");
        ng.value.rowFields.pop("Period");
    } else {
        ng.value.columnFields.pop("Period");
        ng.value.rowFields.push("Period");
    }
}
</script>

<style>
.container>label {
    width: 120px;
    text-align: right;
}

.container>.wj-control {
    margin-bottom: 6px;
}

.wj-flexgrid {
    height: 200px;
}

body {
    margin-bottom: 24pt;
}
</style>