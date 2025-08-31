<template>
    <div class="container-fluid">
        <div>Codabar barcode</div>
        <wj-barcode-codabar :value="theValue" :autoWidthZoom="2"></wj-barcode-codabar>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("A15126893B");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-codabar {
    height: 90px;
}
</style>