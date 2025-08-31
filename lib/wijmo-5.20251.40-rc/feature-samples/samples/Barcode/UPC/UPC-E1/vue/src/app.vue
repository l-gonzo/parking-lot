<template>
    <div class="container-fluid">
        <div>UPC-E1 barcode</div>
        <wj-barcode-upc-e1 :value="theValue"></wj-barcode-upc-e1>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("012345");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-upce1 {
    width: 140px;
    height: 90px;
}
</style>