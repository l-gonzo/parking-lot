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
    doc.drawText("Demo page.");
    //
    doc.end();
}
</script>

<style>
body {
    margin-bottom: 24px;
}
</style>