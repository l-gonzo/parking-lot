<template>
    <div class="container-fluid">
        <div>Code93 barcode</div>
        <wj-barcode-code93 :value="theValue" :checkDigit="true" :autoWidthZoom="2"></wj-barcode-code93>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("CODE93");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-code93 {
    height: 90px;
}
</style>