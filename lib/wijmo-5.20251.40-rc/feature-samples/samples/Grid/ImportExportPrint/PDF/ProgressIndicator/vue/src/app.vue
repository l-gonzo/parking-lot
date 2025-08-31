<template>
    <main class="container-fluid">
        <wj-flex-grid class="grid" :autoGenerateColumns=false :itemsSource="data" :initialized="gridInitialized">
            <wj-flex-grid-column header="ID" binding="id"></wj-flex-grid-column>
            <wj-flex-grid-column header="Country" binding="country"></wj-flex-grid-column>
            <wj-flex-grid-column header="Product" binding="product"></wj-flex-grid-column>
            <wj-flex-grid-column header="Amount" binding="amount" format="c"></wj-flex-grid-column>
            <wj-flex-grid-column header="Pending" binding="amount2" format="c2"></wj-flex-grid-column>
            <wj-flex-grid-column header="Discount" binding="discount" format="p1"></wj-flex-grid-column>
            <wj-flex-grid-column header="Active" binding="active"></wj-flex-grid-column>
        </wj-flex-grid>

        <div class="row ">
            <div class="col-md-6 col-xs-12 well well-sm">
                <wj-linear-gauge :isReadOnly=true :min=0 :max=100 :value=0 :showText="'Value'"
                    :initialized="progressBarInitialized">
                </wj-linear-gauge>
                <button class="btn btn-default" @click="exportPdf()">Export</button>
                <button class="btn btn-default" @click="cancel()">Cancel</button>
            </div>
        </div>
    </main>
</template>

<script setup>
import * as pdf from "@mescius/wijmo.pdf";
import * as gridPdf from "@mescius/wijmo.grid.pdf";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData(3000));
const worker = ref(null);
const flexGrid = ref(null);
const progressBar = ref(null);

function gridInitialized(ctl) {
    flexGrid.value = ctl;
}

function progressBarInitialized(ctl) {
    progressBar.value = ctl;
}

function exportPdf() {
    cancel();
    //
    worker.value = loadWorker("./export-grid.js", () => {
        gridPdf.PdfWebWorkerClient.exportGrid(
            worker.value,
            flexGrid.value,
            "FlexGrid.pdf",
            {
                scaleMode: gridPdf.ScaleMode.PageWidth,
                styles: {
                    cellStyle: {
                        backgroundColor: "#ffffff",
                        borderColor: "#c6c6c6",
                    },
                    altCellStyle: {
                        backgroundColor: "#f9f9f9",
                    },
                    groupCellStyle: {
                        backgroundColor: "#dddddd",
                    },
                    headerCellStyle: {
                        backgroundColor: "#eaeaea",
                    },
                },
            },
            null,
            (progress) => (progressBar.value.value = progress * 100),
        );
    });
}

function cancel() {
    if (worker.value) {
        worker.value.terminate();
    }
    progressBar.value.value = 0;
}

//
// Creates web worker that executes the module from the specified URL.
function loadWorker(url, ready) {
    let worker = new Worker("src/workers/worker-loader.js");
    //
    worker.addEventListener("message", (e) => {
        if (e.data === "#ready#") {
            ready();
        }
    });
    //
    worker.postMessage({ url: url });
    //
    return worker;
}
</script>

<style>
.wj-flexgrid {
    height: 400px;
    margin: 6px 0;
}

.wj-gauge {
    margin: 20px auto;
}
</style>