<template>
    <main class="container-fluid">
        <div v-html="logText" class="log"></div>
        <wj-flex-grid :autoClipboard="false" :itemsSource="data" :initialized="flexInitialized">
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
import { ref } from "vue";

const data = ref(DataService.getData());
const countries = ref(DataService.getCountries());
const logText = ref("please select a range on the grid");

function flexInitialized(flexgrid) {
    logText.value = "";
    flexgrid.beginningEdit.addHandler((s, e) => {
        let col = s.columns[e.col];
        if (col.binding != "overdue") {
            let item = s.rows[e.row].dataItem;
            if (item.overdue) {
                // prevent editing overdue items
                e.cancel = true;
                logText.value = "Overdue items cannot be edited";
            }
        }
    });
    flexgrid.cellEditEnding.addHandler((s, e) => {
        logText.value = "";
        let col = s.columns[e.col];
        if (col.binding == "sales" || col.binding == "expenses") {
            let value = wijmo.changeType(s.activeEditor.value, wijmo.DataType.Number, col.format);
            if (!wijmo.isNumber(value) || value < 0) {
                // prevent negative sales/expenses
                e.cancel = true;
                logText.value = "Please enter a positive amount";
            }
        }
    });
}
</script>

<style>
.wj-flexgrid {
    max-height: 200px;
    margin-bottom: 12px;
}

.container-fluid .log {
    font-style: italic;
    text-align: center;
    margin-bottom: 10px;
    opacity: 0.5;
}

body {
    margin-bottom: 24px;
}
</style>