<template>
    <div class="container-fluid">
        <div>EAN-8 barcode</div>
        <wj-barcode-ean8 :value="theValue"></wj-barcode-ean8>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("9031101");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-ean8 {
    width: 170px;
    height: 90px;
}
</style>