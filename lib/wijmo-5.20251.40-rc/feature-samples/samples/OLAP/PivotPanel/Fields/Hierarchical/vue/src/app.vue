<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-sm-4">
                <wj-pivot-panel :items-source="ng" />
            </div>
            <div class="col-sm-8">
                <wj-pivot-grid :items-source="ng" />
            </div>
        </div>
    </div>
</template>

<script setup>
import { PivotEngine } from "@mescius/wijmo.olap";
import { getData } from "./data";
import { ref } from "vue";

const ng = ref(
    new PivotEngine({
        autoGenerateFields: false,
        fields: [
            {
                header: "Dimensions",
                subFields: [
                    { header: "Buyer", binding: "buyer" },
                    { header: "Type", binding: "type" },
                    {
                        header: "Date",
                        subFields: [
                            { header: "Year", binding: "date", format: "yyyy" },
                            { header: "Quarter", binding: "date", format: '"Q"Q' },
                            { header: "Month", binding: "date", format: "MMM" },
                        ],
                    },
                ],
            },
            {
                header: "Measures",
                subFields: [{ header: "Amount", binding: "amount", format: "c0" }],
            },
        ],

        valueFields: ["Amount"], // summarize amounts
        rowFields: ["Year", "Quarter"], // by year and quarter
        columnFields: ["Buyer"], // and by buyer
        showRowTotals: "Subtotals",
        itemsSource: getData(), // raw data
    }),
);
</script>

<style>
#sample-panel {
    background: #eee;
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.19), 0 6px 6px rgba(0, 0, 0, 0.23);
}

.wj-pivotpanel .wj-flexgrid {
    background: inherit;
    max-height: 300px;
}
</style>