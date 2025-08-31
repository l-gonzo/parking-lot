<template>
    <div class="container-fluid">
        <wj-pivot-grid :items-source="ng"></wj-pivot-grid>
        <p>
            Customize the "Period" field by changing its format:
        </p>
        <wj-combo-box :items-source="formats" display-member-path="name" selected-value-path="value"
            :textChanged="onTextChanged"></wj-combo-box>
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
            { binding: "date", header: "Period", format: '"Q"q' },
            { binding: "buyer", header: "Person" },
            { binding: "type", header: "Category" },
            { binding: "amount", header: "Total", format: "c0", aggregate: "Sum" },
            { binding: "amount", header: "Average", format: "c0", aggregate: "Avg" },
        ],

        itemsSource: getData(1000), // raw data
        showRowTotals: "Subtotals",
        valueFields: ["Total", "Average"], // show amount spent
        rowFields: ["Year", "Period"], // by Year and Quarter
    }),
);
const formats = ref([
    { name: 'Quarter ("Q"q)', value: '"Q"q' },
    { name: 'Fiscal Quarter ("FQ"u)', value: '"FQ"u' },
    { name: "Long Month (MMMM)", value: "MMMM" },
    { name: "Short Month (MMM)", value: "MMM" },
    { name: "Month Number (M )", value: "M " },
]);
const fld = ref(null);

onMounted(function () {
    fld.value = ng.value.fields.getField("Period");
});

function onTextChanged(combox) {
    fld.value.format = combox.selectedValue;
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