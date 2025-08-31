<template>
    <main class="container-fluid">
        <wj-flex-grid :itemsSource="data" :initialized="flexInitialized">
            <wj-flex-grid-column binding="id" header="ID" :width="50" :isReadOnly="true" />
            <wj-flex-grid-column binding="country" header="Country" :isRequired="true" :dataMap="countries" />
            <wj-flex-grid-column binding="sales" header="Sales" format="n2" />
            <wj-flex-grid-column binding="expenses" header="Expenses" format="n2" />
            <wj-flex-grid-column binding="overdue" header="Overdue" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as DataService from "./data";
import { Tooltip, format } from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(DataService.getData());
const countries = ref(DataService.getCountries());

function flexInitialized(flexgrid) {
    let tt = new Tooltip();
    flexgrid.resizingColumn.addHandler((s, e) => {
        var cell = s.columnHeaders.getCellElement(0, e.col);
        var col = e.panel.columns[e.col];
        var tip = format("Column: <b>{col}</b>, Width: <b>{wid:n0}px</b>", {
            col: col.header || "[no header]",
            wid: col.width,
        });
        tt.show(cell, tip);
    });
    flexgrid.resizedColumn.addHandler(() => {
        tt.hide();
    });
}
</script>

<style>
.wj-flexgrid {
    max-height: 200px;
    margin-bottom: 12px;
}
</style>