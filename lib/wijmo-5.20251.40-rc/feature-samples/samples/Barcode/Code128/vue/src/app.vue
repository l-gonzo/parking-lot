<template>
    <div class="container-fluid">
        <div>Code128 barcode</div>
        <wj-barcode-code128 :value="theValue" :autoWidthZoom="2"></wj-barcode-code128>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("Code128Demo");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-code128 {
    height: 90px;
}
</style>