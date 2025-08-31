<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-6">
                <wj-multi-auto-complete placeholder="'Select some countries'" :selectedItemsChanged="handleSelectedItemsChanged"
                    :displayMemberPath="'country'" :itemsSource="data" :selectedIndex="-1">
                </wj-multi-auto-complete>
            </div>
            <div class="col-xs-6">
                <p>
                    <b>Selected Items:</b>
                </p>
                <ul>
                    <li v-for="(item, index) of selectedItems" :key="index">
                        {{ item.country }}
                    </li>
                </ul>
            </div>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const selectedItems = ref({});

function handleSelectedItemsChanged(sender, args) {
    selectedItems.value = [...sender.selectedItems];
}
</script>

<style>
body {
    margin-bottom: 24pt;
}
</style>