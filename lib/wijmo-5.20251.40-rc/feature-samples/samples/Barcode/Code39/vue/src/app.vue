<template>
    <div class="container-fluid">
        <div>Code39 barcode</div>
        <wj-barcode-code39 :value="theValue" :autoWidthZoom="2"></wj-barcode-code39>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("A1312BCV");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-code39 {
    height: 90px;
}
</style>