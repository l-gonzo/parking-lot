<template>
    <div class="container-fluid">
        <div>DataMatrix barcode</div>
        <wj-barcode-data-matrix-ecc200 :value="theValue"></wj-barcode-data-matrix-ecc200>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("abcdefghijklmnopqrstuvwxyz1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-datamatrix {
    width: 170px;
    height: 170px;
}
</style>