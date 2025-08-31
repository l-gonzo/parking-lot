<template>
    <div class="container-fluid">
        <div>UPC-A barcode</div>
        <wj-barcode-upc-a :value="theValue"></wj-barcode-upc-a>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("01234567890");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-upca {
    width: 230px;
    height: 90px;
}
</style>