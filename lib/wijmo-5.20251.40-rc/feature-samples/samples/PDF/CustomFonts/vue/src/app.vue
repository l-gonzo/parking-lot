<template>
    <div class="container-fluid">
        <!-- Export button -->
        <button class="btn btn-default" @click="exportPDF">Export</button>
    </div>
</template>

<script setup>
import * as pdf from "@mescius/wijmo.pdf";
import { ref } from "vue";

null;

function exportPDF() {
    let doc = new pdf.PdfDocument({
        ended: (sender, args) => pdf.saveBlob(args.blob, "Document.pdf"),
    });
    //
    doc.registerFont({
        source: "resources/fira/FiraSans-Regular.ttf",
        name: "fira",
        style: "normal",
        weight: "normal",
        sansSerif: true,
    });
    //
    doc.registerFont({
        source: "resources/fira/FiraSans-Bold.ttf",
        name: "fira",
        style: "normal",
        weight: "bold",
        sansSerif: true,
    });
    //
    doc.drawText("Here is the standard Times font.");
    //
    let font = new pdf.PdfFont("fira");
    doc.drawText("Here is the FiraSans-Regular font.", null, null, { font: font });
    //
    font.weight = "bold";
    doc.drawText("Here is the FiraSans-Bold font.", null, null, { font: font });
    //
    doc.end();
}
</script>

<style>
body {
    margin-bottom: 24px;
}
</style>