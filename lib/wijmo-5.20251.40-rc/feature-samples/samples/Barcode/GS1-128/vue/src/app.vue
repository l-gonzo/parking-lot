<template>
    <div class="container-fluid">
        <div>GS1-128 barcode</div>
        <wj-barcode-gs1_128 :value="theValue" :autoWidthZoom="2"></wj-barcode-gs1_128>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("GS1128Demo");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-gs1_128 {
    height: 90px;
}
</style>