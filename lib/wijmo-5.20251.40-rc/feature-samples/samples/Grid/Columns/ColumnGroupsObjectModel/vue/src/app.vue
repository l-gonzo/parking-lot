<template>
    <main class="container-fluid">
        <label>
            Collapse/Expand Animation
            <input type="checkbox" v-model="animated" />
        </label>
        <label>
            Use cell templates
            <input type="checkbox" v-model="useCellTemplates" />
        </label>
        <div v-bind:class="{ animated: animated }">
            <wj-flex-grid headersVisibility="Column" showSelectedHeaders="All" :alternatingRowStep="0"
                :showMarquee="true" :autoGenerateColumns="false" :itemsSource="data">
                <wj-flex-grid-column-group binding="name" header="Name" :width="150" />
                <wj-flex-grid-column-group binding="currency" header="Curr" :width="80" align="center" />
                <wj-flex-grid-column-group ref="allocGr" header="Allocation" align="center" collapseTo="alloc.amount">
                    <wj-flex-grid-cell-template cellType="ColumnHeader" :autoSizeRows="false" v-if="useCellTemplates"
                        v-slot="cell">
                        <input type="checkbox" v-model="allocGr.isCollapsed">
                        {{ cell.col.header }}
                    </wj-flex-grid-cell-template>
                    <wj-flex-grid-column-group binding="alloc.stock" header="Stocks" format="p0" :width="80">
                        <wj-flex-grid-cell-template cellType="Cell" v-if="useCellTemplates" v-slot="cell">
                            <span
                                :class="cell.row.grid.getCellData(cell.row.index, cell.col.index, false) > .2 ? 'big-val' : 'small-val'">
                                {{ cell.row.grid.getCellData(cell.row.index, cell.col.index, true) }}
                            </span>
                        </wj-flex-grid-cell-template>
                    </wj-flex-grid-column-group>
                    <wj-flex-grid-column-group binding="alloc.bond" header="Bonds" format="p0" :width="80">
                        <wj-flex-grid-cell-template cellType="Cell" v-if="useCellTemplates" v-slot="cell">
                            <span
                                :class="cell.row.grid.getCellData(cell.row.index, cell.col.index, false) > .2 ? 'big-val' : 'small-val'">
                                {{ cell.row.grid.getCellData(cell.row.index, cell.col.index, true) }}
                            </span>
                        </wj-flex-grid-cell-template>
                    </wj-flex-grid-column-group>
                    <wj-flex-grid-column-group header="Detail" align="center">
                        <wj-flex-grid-column-group binding="alloc.cash" header="Cash" format="p0" :width="80">
                            <wj-flex-grid-cell-template cellType="Cell" v-if="useCellTemplates" v-slot="cell">
                                <span
                                    :class="cell.row.grid.getCellData(cell.row.index, cell.col.index, false) > .2 ? 'big-val' : 'small-val'">
                                    {{ cell.row.grid.getCellData(cell.row.index, cell.col.index, true) }}
                                </span>
                            </wj-flex-grid-cell-template>
                        </wj-flex-grid-column-group>
                        <wj-flex-grid-column-group binding="alloc.other" header="Other" format="p0" :width="80">
                            <wj-flex-grid-cell-template cellType="Cell" v-if="useCellTemplates" v-slot="cell">
                                <span
                                    :class="cell.row.grid.getCellData(cell.row.index, cell.col.index, false) > .2 ? 'big-val' : 'small-val'">
                                    {{ cell.row.grid.getCellData(cell.row.index, cell.col.index, true) }}
                                </span>
                            </wj-flex-grid-cell-template>
                        </wj-flex-grid-column-group>
                    </wj-flex-grid-column-group>
                    <wj-flex-grid-column-group binding="alloc.amount" header="Amount" format="c0" :width="100"
                        cssClass="main-column" />
                </wj-flex-grid-column-group>
                <wj-flex-grid-column-group header="Perf" align="center">
                    <wj-flex-grid-column-group header="Short" align="center" collapseTo="perf.ytd" :isCollapsed="true">
                        <wj-flex-grid-column-group binding="perf.ytd" header="YTD" format="p2" :width="100"
                            cssClass="main-column" />
                        <wj-flex-grid-column-group binding="perf.m1" header="1 M" format="p2" :width="80" />
                    </wj-flex-grid-column-group>
                    <wj-flex-grid-column-group header="Long" align="center" collapseTo="perf.m12" :isCollapsed="true">
                        <wj-flex-grid-column-group binding="perf.m6" header="6 M" format="p2" :width="80" />
                        <wj-flex-grid-column-group binding="perf.m12" header="12 M" format="p2" :width="100"
                            cssClass="main-column" />
                    </wj-flex-grid-column-group>
                </wj-flex-grid-column-group>
            </wj-flex-grid>
        </div>
    </main>
</template>

<script setup>
import "https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.1.0/css/flag-icon.css";
import * as DataService from "./data";
import { ref, onMounted } from "vue";

const data = ref(DataService.getData());
const animated = ref(true);
const useCellTemplates = ref(true);
const allocGr = ref(null);

// Ensure allocGr is bound correctly after the component is mounted
onMounted(() => {
    if (allocGr.value && allocGr.value.control) {
        allocGr.value = allocGr.value.control; 
    }
});
</script>

<style>
label {
    display: block !important;
}

.wj-flexgrid {
    margin: 10px 0;
}

/* highlight the main column in the group */
.wj-flexgrid .wj-cells .wj-cell.main-column {
    background: #e3f4ff;
}

/* some conditional formatting */
.big-val {
    font-weight: bold;
    color: darkgreen;
}

.small-val {
    font-style: italic;
    color: rgb(202, 0, 0);
}

/* some animation when collapsing/expanding the groups */
.animated .wj-flexgrid .wj-colheaders .wj-header.wj-cell.wj-colgroup {
    transition: all .2s;
}
</style>