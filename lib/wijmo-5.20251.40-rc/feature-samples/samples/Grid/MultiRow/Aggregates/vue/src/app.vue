<template>
    <div class="container-fluid">
        <label>
            multiRowGroupHeaders:
            <input type="checkbox" checked @click="checkboxClicked($event)" />
        </label>
        <wj-multi-row :itemsSource="data" :layoutDefinition="layout" :multiRowGroupHeaders="multiRowGroupHeaders"
            :initialized="multirowInitialized"></wj-multi-row>
    </div>
</template>

<script>
import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue"
import { GroupRow } from '@mescius/wijmo.grid';
import { registerGridMultirow } from "@mescius/wijmo.vue2.grid.multirow";
import { getGroupedData, getLayoutDefinition } from './data';

let App = {
    name: "app",
    data: function () {
        return {
            data: getGroupedData(200),
            layout: getLayoutDefinition(),
            multiRowGroupHeaders: true
        }
    },
    methods: {
        multirowInitialized: function (sender) {
            sender.collapseGroupsToLevel(1);
            // Push aggregate rows as per Multirow's layout definition
            sender.columnFooters.rows.push(new GroupRow());
            sender.columnFooters.rows.push(new GroupRow());
            sender.bottomLeftCells.setCellData(1, 0, 'Σ')
        },
        checkboxClicked: function (event) {
            this.multiRowGroupHeaders = event.target.checked;
        },
    },
};

const app = createApp(App);
registerGridMultirow(app)
app.mount('#app');

</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}

.wj-multirow .wj-cell.sales {
    color: darkgreen;
    font-weight: bold;
    font-style: italic;
}

.wj-multirow .wj-cell.expenses {
    color: darkred;
    font-weight: bold;
    font-style: italic;
}
</style>