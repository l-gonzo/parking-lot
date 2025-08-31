<template>
    <div class="container-fluid">
        <div>DataMatrix barcode</div>
        <wj-barcode-data-matrix-ecc000 :value="theValue" :version="theVersion"></wj-barcode-data-matrix-ecc000>
    </div>
</template>

<script setup>
import { DataMatrixVersion } from "@mescius/wijmo.barcode.specialized";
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