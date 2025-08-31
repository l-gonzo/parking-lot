<template>
    <main class="container-fluid">
        <div class="row">
            <div class="col-xs-5">
                <wj-list-box :displayMemberPath="'country'" :checkedMemberPath="'selected'"
                    :checkedItemsChanged="onCheckedItemChanged" :itemsSource="data"></wj-list-box>
            </div>
            <div class="col-xs-7">
                <p>
                    <b>Checked Items:</b>
                </p>
                <ul>
                    <li v-for="item of checkedItems" :key="item.id">
                        {{ item.country }}
                    </li>
                </ul>
            </div>
        </div>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const checkedItems = ref([]);
const data = ref(getData());

function onCheckedItemChanged(listBox) {
    checkedItems.value = listBox.checkedItems;
}
</script>

<style>
.container-fluid .wj-listbox {
    max-height: 200px;
}

body {
    margin-bottom: 24pt;
}
</style>