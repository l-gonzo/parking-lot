<template>
    <div class="container-fluid">
        <div>Interleaved2of5 barcode</div>
        <wj-barcode-interleaved2of5 :value="theValue" :autoWidthZoom="2"></wj-barcode-interleaved2of5>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("1234567895");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-interleaved2of5 {
    height: 90px;
}
</style>