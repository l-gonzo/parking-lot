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
        header: {
            declarative: {
                text: "\tTitle\t&[Page]",
                font: new pdf.PdfFont("helvetica", 10, "normal", "bold"),
            },
        },
        footer: {
            declarative: {
                text: "\t&[Page]\\&[Pages]",
                brush: "#3173c0",
                font: new pdf.PdfFont("helvetica", 10, "normal", "bold"),
            },
        },
        ended: (sender, args) => pdf.saveBlob(args.blob, "Document.pdf"),
    });
    //
    doc.drawText("Lorem ipsum");
    //
    doc.addPage();
    doc.drawText("Lorem ipsum");
    //
    doc.end();
}
</script>

<style>
    body {
        margin-bottom: 24px;
    }
</style>