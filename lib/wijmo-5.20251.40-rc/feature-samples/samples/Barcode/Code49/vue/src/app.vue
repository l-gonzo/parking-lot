<template>
    <div class="container-fluid">
        <div>Code49 barcode</div>
        <wj-barcode-code49 :value="theValue"></wj-barcode-code49>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("Code49_123");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-code49 {
    width: 170px;
    height: 80px;
}
</style>