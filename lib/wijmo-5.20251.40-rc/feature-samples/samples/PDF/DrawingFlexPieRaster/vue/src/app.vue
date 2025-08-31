<template>
    <div class="container-fluid">
        <wj-flex-pie binding="value" bindingName="name" :innerRadius=0.75 :itemsSource="data"
            :initialized="initializeFlexPie">
            <wj-flex-pie-data-label content="{value:c1}" position="Inside"></wj-flex-pie-data-label>
        </wj-flex-pie>
        <!-- Export button -->
        <button class="btn btn-default" @click="exportPDF">Export</button>
    </div>
</template>

<script setup>
import * as chart from "@mescius/wijmo.chart";
import "@mescius/wijmo.chart.render";
import * as pdf from "@mescius/wijmo.pdf";
//
import { getExpenses } from "./data";
import { ref } from "vue";

const data = ref(
    ((totals) => [
        { name: "Hotel", value: totals.hotel },
        { name: "Transport", value: totals.transport },
        { name: "Meal", value: totals.meal },
        { name: "Fuel", value: totals.fuel },
        { name: "Misc", value: totals.misc },
    ])(getExpenses().totals),
);
const flexPie = ref(null);

function initializeFlexPie(ctrl) {
    flexPie.value = ctrl;
}

function exportPDF() {
    let doc = new pdf.PdfDocument({
        ended: (sender, args) => pdf.saveBlob(args.blob, "Document.pdf"),
    });
    //
    flexPie.value.saveImageToDataUrl(chart.ImageFormat.Png, (url) => {
        doc.drawText("Total expenses by category:");
        doc.drawImage(url);
        doc.end();
    });
}
</script>

<style>
body {
    margin-bottom: 24px;
}

.wj-flexpie {
    width: 500px;
}
</style>