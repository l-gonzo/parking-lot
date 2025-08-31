<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :initialized="initializeGrid">
            <wj-flex-grid-column binding="id" header="ID" :width=50 :isReadOnly=true />
            <wj-flex-grid-column binding="country" header="Country" :isRequired="true" :dataMap="countries" />
            <wj-flex-grid-column binding="sales" header="Sales" format="n2" />
            <wj-flex-grid-column binding="expenses" header="Expenses" format="n2" />
            <wj-flex-grid-column binding="overdue" header="Overdue" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { isNumber, changeType, DataType } from "@mescius/wijmo";
import { ref } from "vue";

const data = ref([]);
const countries = ref(["US", "Germany", "UK", "Japan", "Italy", "Greece"]);

function initializeGrid(flex) {
    data.value = _getData();

    // event-based validation
    flex.cellEditEnding.addHandler((s, e) => {
        let col = s.columns[e.col];
        if (col.binding == "sales" || col.binding == "expenses") {
            let value = changeType(s.activeEditor.value, DataType.Number, col.format);
            if (!isNumber(value) || value < 0) {
                e.cancel = true;
                e.stayInEditMode = true;
                alert("Please enter a positive amount.");
            }
        }
    });
}

// create some random data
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

body {
    margin-bottom: 24px;
}
</style>