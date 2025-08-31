<template>
    <div class="container-fluid">
        <label>
            Layout option:
            <wj-combo-box :itemsSource="layoutDefs" :displayMemberPath="'name'" v-model="currentLayout" />
        </label>
        <p>{{ currentLayout.description }}</p>
        <wj-multi-row :itemsSource="orders" :layoutDefinition="currentLayout.def" />
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const orders = ref(null);
const layoutDefs = ref(null);
const currentLayout = ref(null);

let appData = getData();
orders.value = appData.orders;
layoutDefs.value = appData.layoutDefs;
currentLayout.value = appData.layoutDefs.currentItem;
</script>

<style>
.wj-multirow {
    height: 400px;
    margin: 6px 0;
}
</style>