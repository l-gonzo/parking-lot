<template>
    <div class="container-fluid">
        <div>GS1 DataBar StackedOmnidirectional barcode</div>
        <wj-barcode-gs1-data-bar-stacked-omnidirectional
            :value="theValue"></wj-barcode-gs1-data-bar-stacked-omnidirectional>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("(01)20012345678909");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-gs1databar-stacked-omnidirectional {
    width: 120px;
    height: 90px;
}
</style>