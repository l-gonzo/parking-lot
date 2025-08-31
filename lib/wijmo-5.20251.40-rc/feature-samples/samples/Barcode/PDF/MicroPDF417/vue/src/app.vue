<template>
    <div class="container-fluid">
        <div>MicroPDF417 barcode</div>
        <wj-barcode-micro-pdf417 :value="theValue"></wj-barcode-micro-pdf417>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("This is a MicroPDF417 barcode");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-micropdf417 {
    width: 180px;
    height: 90px;
}
</style>