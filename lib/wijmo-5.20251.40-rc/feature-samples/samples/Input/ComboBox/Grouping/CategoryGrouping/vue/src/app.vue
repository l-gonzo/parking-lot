<template>
    <main class="container-fluid">
        <wj-combo-box :itemsSource="data" :displayMemberPath="'header'" :selectedIndex="1"
            :format-item="formatItem"></wj-combo-box>
        <p>
            The same technique applies to the <b>AutoComplete</b>
            control:
        </p>
        <wj-auto-complete :itemsSource="data" :displayMemberPath="'header'" :selectedIndex="1"
            :format-item="formatItem"></wj-auto-complete>
    </main>
</template>

<script setup>
import { getOptions } from "./data";
import { ref } from "vue";

const data = ref(getOptions());

function formatItem(sender, e) {
    let dataItem = e.data;
    if (dataItem.category) {
        e.item.classList.add("category");
        e.item.classList.add("wj-state-disabled");
    }
}
</script>

<style>
.wj-listbox-item.category {
    padding-top: 4px;
    padding-left: 5px;
    font-size: 120%;
    font-weight: bold;
    background: #f0f0f0;
    color: #6D6C75;
    position: sticky;
    top: 0;
    opacity: 1;
}

.wj-combobox {
    margin-bottom: 12px;
}

body {
    margin-bottom: 24px;
}
</style>