<template>
    <div class="container-fluid">
        <wj-menu :isButton="true" :displayMemberPath="'header'" :selectedValuePath="'value'"
            :header="'Run: <b>' + selectedItem.header + '</b>'" :itemsSource="source" :itemClicked="itemClicked"
            :selectedItem="selectedItem" :selectedIndexChanged="selectedIndexChanged">
        </wj-menu>
    </div>
</template>

<script setup>
import { ref } from "vue";

let sourceData = [
    { header: "Internet Explorer", value: "IE" },
    { header: "Chrome", value: "CHR" },
    { header: "Firefox", value: "FFX" },
    { header: "Safari", value: "IOS" },
    { header: "Opera", value: "OPR" },
];

const source = ref(sourceData);
const selectedItem = ref(sourceData[2]);

function itemClicked(menu) {
    alert("Running " + menu.selectedValue);
}

function selectedIndexChanged(sender) {
    if (sender.selectedItem) {
        selectedItem.value = sender.selectedItem;
    }
}
</script>

<style>
body {
    margin-bottom: 24pt;
}
</style>