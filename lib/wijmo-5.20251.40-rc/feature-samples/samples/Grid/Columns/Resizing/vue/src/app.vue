<template>
	<main class="container-fluid">
		<label> Column Resize Mode <span id="columnResize"></span>
            <wj-combo-box :initialized="initCombo" :itemsSource="comboBoxData" :text="'Column'"
                :textChanged="onTextChanged"></wj-combo-box>
        </label>
		<wj-flex-grid :deferResizing=true :itemsSource="data" :initialized="initializeGrid">
			<wj-flex-grid-column header="ID" binding="id" :width=80></wj-flex-grid-column>
			<wj-flex-grid-column header="Country" binding="country"></wj-flex-grid-column>
			<wj-flex-grid-column header="Sales" binding="sales"></wj-flex-grid-column>
			<wj-flex-grid-column header="Expenses" binding="expenses"></wj-flex-grid-column>
		</wj-flex-grid>
		<div class="panel panel-warning">
			<div class="panel-heading">
				To resize multiple columns at once, select a range and press the control
				key while resizing one of the columns in the selected range.
			</div>
		</div>
	</main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

const data = ref(_getData());
const comboBoxData = ref("None,Columns,Rows,Both,ColumnsAllCells,RowsAllCells,BothAllCells,ColumnsOverflow,RowsOverflow,BothOverflow,ColumnsAllCellsOverflow,RowsAllCellsOverflow,BothAllCellsOverflow".split(','));
const flexGrid = ref(null);
const allowResizingCb = ref(null);

function initCombo(combo) {
    allowResizingCb.value = combo;
}
function onTextChanged() {
    flexGrid.value.allowResizing = allowResizingCb.value.selectedValue;
}

function initializeGrid(flexGridref) {
    flexGrid.value = flexGridref;
}

function _getData() {
    // generate some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid {
	height: 150px;
	margin: 10px 0;
}
</style>