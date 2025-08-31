<template>
	<main class="container-fluid">
		<div class="row">
			<div class="col-sm-4 col-md-4">
				<h3>Edit the ColumnCollection</h3>
				<div class="row">
					<div class="col-md-5">
						<wj-list-box :itemsSource="columnsAvailable"></wj-list-box>
					</div>

					<div class="col-md-2">
						<button type="button" aria-label="right button" class="btn btn-default btn-lg btn-block"
							:disabled="columnsAvailable.currentItem == null" @click="addColumn" title="Add Column">
							<span class="wj-glyph-right"></span>
						</button>
						<button type="button" aria-label="left button" class="btn btn-default btn-lg btn-block"
							:disabled="columns.currentItem == null" @click="removeColumn" title="Remove Column">
							<span class="wj-glyph-left"></span>
						</button>
						<button type="button" aria-label="up button" class="btn btn-default btn-lg btn-block"
							:disabled="columns.currentPosition <= 0" @click="moveColumn(-1)" title="Move Column Up">
							<span class="wj-glyph-up"></span>
						</button>
						<button type="button" aria-label="down button" class="btn btn-default btn-lg btn-block"
							:disabled="columns.currentPosition >= columns.items.length - 1" @click="moveColumn(1)"
							title="Move Column Down">
							<span class="wj-glyph-down"></span>
						</button>
					</div>

					<div class="col-md-5">
						<wj-list-box :itemsSource="columns"></wj-list-box>
					</div>
				</div>
			</div>

			<div class="col-sm-8 col-md-8">
				<h3>See the result here</h3>
				<ul>
					<li v-for="col in columns.items" :key="col">{{ columnHeaderCase(col) }}</li>
				</ul>
				<wj-flex-grid class="wide" :items-source="data" :draggedColumn="draggedColumn">
					<wj-flex-grid-column v-for="(col, index) in columns.items" :key="getColKey(col, index)" :binding="col"
						:header="columnHeaderCase(col)"></wj-flex-grid-column>
				</wj-flex-grid>
			</div>
		</div>
	</main>
</template>

<script setup>
import { CollectionView, toHeaderCase, ObservableArray } from "@mescius/wijmo";
import { getData } from "./data";
import { ref, onMounted } from "vue";

let _data = getData(50);
const fields = Object.keys(_data[0]);

const data = ref(new CollectionView(_data));
const columnsAvailable = ref(new CollectionView(fields));
const columns = ref(new CollectionView([]));

onMounted(function () {
    // Add default columns
    for (let i = 0; i < 3; i++) {
        columnsAvailable.value.moveCurrentToFirst();
        addColumn();
    }
});
function getColKey(col, index) {
	return col + '-' + index;
}
function addColumn() {
    let item = columnsAvailable.value.currentItem,
        index = columns.value.currentPosition;
    if (item) {
        columnsAvailable.value.remove(item);
        columns.value.sourceCollection.splice(Math.max(0, index), 0, item);
        columns.value.refresh();
        columns.value.moveCurrentTo(item);
    }
}

function removeColumn() {
    var item = columns.value.currentItem,
        index = columnsAvailable.value.currentPosition;
    if (item) {
        columns.value.remove(item);
        columnsAvailable.value.sourceCollection.splice(Math.max(0, index), 0, item);
        columnsAvailable.value.refresh();
        columnsAvailable.value.moveCurrentTo(item);
    }
}

function moveColumn(offset) {
    var item = columns.value.currentItem;
    if (item) {
        var arr = columns.value.sourceCollection,
            index = arr.indexOf(item),
            newIndex = index + offset;
        if (index > -1 && newIndex > -1) {
            arr.splice(index, 1);
            arr.splice(newIndex, 0, item);
            columns.value.refresh();
            columns.value.moveCurrentTo(item);
        }
    }
}

function columnHeaderCase(col) {
    return toHeaderCase(col);
}

function draggedColumn(s) {
    var _columns = new ObservableArray();
    for (var i = 0; i < s.columns.length; i++) {
        _columns.push(s.columns[i].binding);
    }
    columns.value.sourceCollection = _columns;
}
</script>

<style>
.wide {
	width: 100%;
}

.wj-flexgrid {
	width: 100%;
	height: 400px;
}

.wj-listbox {
	width: 100%;
	height: 225px;
}

.btn-block{
    min-width: 50px;
}
</style>