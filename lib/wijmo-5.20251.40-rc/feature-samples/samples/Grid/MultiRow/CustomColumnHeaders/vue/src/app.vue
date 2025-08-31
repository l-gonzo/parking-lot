<template>
    <div class="container-fluid">
        <label>
            Custom Headers:
            <input type="checkbox" checked @click="checkboxClicked($event)" />
        </label>
        <wj-multi-row :itemsSource="data" :layoutDefinition="layout"
            :headerLayoutDefinition="headerLayout"></wj-multi-row>
    </div>
</template>

<script setup>
import { getData, getLayoutDefinition, getHeaderLayoutDefinition } from "./data";
import { ref } from "vue";

const data = ref(getData());
const layout = ref(getLayoutDefinition());
const customHeaderLayout = ref(getHeaderLayoutDefinition()); 
const headerLayout = ref(customHeaderLayout.value);  

function checkboxClicked(event) {
    headerLayout.value = event.target.checked ? customHeaderLayout.value : null;
}
</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}
</style>