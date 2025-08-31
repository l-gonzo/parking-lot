<template>
    <main class="container-fluid">
        <div class="edit-msg" v-html="editMsg"></div>
        <wj-flex-grid :itemsSource="data" :initialized="initializeGrid">
            <wj-flex-grid-column binding="id" header="ID" :width="50" :isReadOnly="true" />
            <wj-flex-grid-column binding="country" header="Country" :isRequired=true :dataMap="countries" />
            <wj-flex-grid-column binding="sales" header="Sales" format="n2" />
            <wj-flex-grid-column binding="expenses" header="Expenses" format="n2" />
            <wj-flex-grid-column binding="overdue" header="Overdue" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcInput from "@mescius/wijmo.input";
import { ref } from "vue";

const editMsg = ref("&nbsp;");
const data = ref([]);
const countries = ref(["US", "Germany", "UK", "Japan", "Italy", "Greece"]);

function initializeGrid(flex) {
    data.value = _getData();
    flex.beginningEdit.addHandler((s, e) => {
        editMsg.value = "&nbsp;";
        let col = s.columns[e.col];
        if (col.binding != "overdue") {
            let item = s.rows[e.row].dataItem;
            if (item.overdue) {
                // prevent editing overdue items
                e.cancel = true;
                editMsg.value = "Overdue items cannot be edited";
            }
        }
    });
    flex.cellEditEnding.addHandler((s, e) => {
        editMsg.value = "&nbsp;";
        let col = s.columns[e.col];
        if (col.binding == "sales" || col.binding == "expenses") {
            let value = wjcCore.changeType(s.activeEditor.value, wjcCore.DataType.Number, col.format);
            if (!wjcCore.isNumber(value) || value < 0) {
                // prevent negative sales/expenses
                e.cancel = true;
                editMsg.value = "Please enter a positive amount";
            }
        }
    });
}

function _getData() {
    let data = [];
    for (let i = 0; i < countries.value.length; i++) {
        data.push({
            id: i,
            country: countries.value[i],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            overdue: i % 4 == 0,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid {
    max-height: 200px;
    margin-bottom: 12px;
}

.edit-msg {
    font-style: italic;
    text-align: center;
    margin-bottom: 10px;
    opacity: .5;
}

body {
    margin-bottom: 24px;
}
</style>