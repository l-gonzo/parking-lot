<template>
    <div class="container-fluid">
        <div>EAN-13 barcode</div>
        <wj-barcode-ean13 :value="theValue" :addOn="theAddOn"></wj-barcode-ean13>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("963850741111");
const theAddOn = ref(86);
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-ean13 {
    width: 280px;
    height: 90px;
}
</style>