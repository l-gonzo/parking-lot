<template>
    <main class="app container-fluid">
        <label>
            Collapse/Expand Animation
            <input type="checkbox" v-model="animated" />
        </label>
        <button id="toggle" class="btn btn-primary" @click="toggleGroups">
            Toggle Column Groups
        </button>
        <div v-bind:class="{ animated: animated }">
            <wj-flex-grid headersVisibility="Column" showSelectedHeaders="All" :alternatingRowStep="0"
                :showMarquee="true" :autoGenerateColumns="false" :columnGroups="columnGroups" :itemsSource="data" />
        </div>
    </main>
</template>

<script setup>
import "https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.1.0/css/flag-icon.css";
import * as DataService from "./data";
import { ref } from "vue";

const data = ref(DataService.getData());
const animated = ref(true);
const colGroups1 = DataService.getColumnGroups()
const colGroups2 = DataService.getDeeperColumnGroups()
const columnGroups = ref(colGroups1);
const toggle = ref(false);

function toggleGroups() {
    toggle.value = !toggle.value;
    columnGroups.value = toggle.value ? colGroups2 : colGroups1;
}
</script>

<style>
.app label {
    display: block;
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