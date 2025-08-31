<template>
    <div class="container-fluid">
        <div>PDF417 barcode</div>
        <wj-barcode-pdf417 :value="theValue" :autoWidthZoom="2"></wj-barcode-pdf417>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("This is a PDF417 barcode");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-pdf417 {
    height: 90px;
}
</style>