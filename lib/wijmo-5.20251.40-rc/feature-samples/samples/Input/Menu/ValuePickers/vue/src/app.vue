<template>
    <div class="container-fluid">
        <wj-menu :value="tax" :header="'Tax'" :itemClicked="selectedTaxChanged">
            <wj-menu-item :value="0">Exempt</wj-menu-item>
            <wj-menu-item :value="0.01">1%</wj-menu-item>
            <wj-menu-item :value="0.05">5%</wj-menu-item>
            <wj-menu-item :value="0.085">8.5%</wj-menu-item>
            <wj-menu-item :value="0.10">10%</wj-menu-item>
            <wj-menu-item :value="0.20">20%</wj-menu-item>
        </wj-menu>
    </div>
</template>

<script setup>
import { ref } from "vue";

const tax = ref(0.085);

function selectedTaxChanged(sender) {
    if (sender.selectedValue) {
        tax.value = sender.selectedValue;
    }
}
</script>

<style>
body {
    margin-bottom: 24pt;
}
</style>