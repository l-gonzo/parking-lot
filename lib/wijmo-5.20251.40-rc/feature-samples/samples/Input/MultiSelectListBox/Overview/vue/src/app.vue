<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-6">
                <div class="form-group">
                    <wj-multi-select-list-box :displayMemberPath="'country'"
                        :showSelectAllCheckbox="showSelectAllCheckbox" :showFilterInput="showFilterInput"
                        :itemsSource="data" :checkedItemsChanged='onCheckedItemsChanged'></wj-multi-select-list-box>
                </div>
                <div class="form-group">
                    <label>
                        Show "Select All" box
                        <input id="selectAll" type="checkbox" v-model="showSelectAllCheckbox">
                    </label>
                </div>
                <div class="form-group">
                    <label>
                        Show "Filter" input
                        <input id="filter" type="checkbox" v-model="showFilterInput">
                    </label>
                </div>
            </div>
            <div class="col-xs-6">
                <p>
                    <b>Checked Items:</b>
                </p>
                <ul>
                    <li v-for="item of checkedItems" :key="item">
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

const showFilterInput = ref(true);
const showSelectAllCheckbox = ref(false);
const data = ref(getData());
const checkedItems = ref([]);

function onCheckedItemsChanged(sender) {
    checkedItems.value = sender.checkedItems;
}
</script>

<style>
.wj-multiselectlistbox {
    max-height: 200px;
    min-width: 150px;
}

body {
    margin-bottom: 24pt;
}
</style>