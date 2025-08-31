<template>
    <div class="container-fluid">
        <label>
            Collapse/Expand Animation
            <input type="checkbox" v-model="animated" />
        </label>
        <button id="toggle" class="btn btn-primary" @click="toggleGroups">
            Toggle Row Groups
        </button>
        <div v-bind:class="{ animated: animated }">
            <wj-transposed-grid showSelectedHeaders="Row" :alternatingRowStep="0" :showMarquee="true"
                :autoGenerateRows="false" :rowGroups="rowGroups" :itemsSource="data" />
        </div>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import { getRowGroups, getDeeperRowGroups, getData } from "./data";
import { ref } from "vue";

const rowGroups1 = getRowGroups();
const rowGroups2 = getDeeperRowGroups();

const data = ref(getData());
const animated = ref(true);
const rowGroups = ref(rowGroups1);
const toggle = ref(false);

function toggleGroups() {
    toggle.value = !toggle.value;
    rowGroups.value = toggle.value ? rowGroups2 : rowGroups1;
}
</script>

<style>
@import "./node_modules/bootstrap/dist/css/bootstrap.css";
@import "./node_modules/@mescius/wijmo.styles/wijmo.css";

label {
    display: block;
}

.wj-transposed-grid {
    margin: 10px 0;
}

/* highlight the main row in the group */
.wj-flexgrid .wj-cells .wj-cell.main-row:not(.wj-state-selected):not(.wj-state-multi-selected) {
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
.animated .wj-rowheaders .wj-header.wj-cell.wj-colgroup {
    transition: all .2s;
}
</style>