<template>
	<main class="container-fluid">
		<wj-flex-grid :initialized="initializeGrid" :itemsSource="data">
		</wj-flex-grid>
		<p>
			The grid now has <span id='rowCount'>{{ rowCount }}</span> rows and
			<span id='cellCount'>{{ cellCount }}</span> cell elements.
		</p>
	</main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData(100));
const rowCount = ref(0);
const cellCount = ref(0);

function initializeGrid(flex) {
    rowCount.value = flex.rows.length;
    cellCount.value = flex.hostElement.querySelectorAll(".wj-cell").length;
    flex.updatedView.addHandler((s) => {
        rowCount.value = s.rows.length;
        cellCount.value = s.hostElement.querySelectorAll(".wj-cell").length;
    });
    flex.scrollPositionChanged.addHandler((s) => {
        // if we're close to the bottom, add 20 items
        if (s.viewRange.bottomRow >= s.rows.length - 1) {
            let view = s.collectionView;
            let index = view.currentPosition; // keep position in case the view is sorted
            _addData(data.value, 20);
            view.refresh();
            view.currentPosition = index;
        }
    });
}

function _addData(data, cnt) {
    let more = getData(cnt, data.length);
    for (let i = 0; i < more.length; i++) {
        data.push(more[i]);
    }
}
</script>

<style>
.wj-flexgrid {
	height: 250px;
}

#rowCount,
#cellCount {
	font-weight: bold;
}

body {
	margin-bottom: 24pt;
}
</style>