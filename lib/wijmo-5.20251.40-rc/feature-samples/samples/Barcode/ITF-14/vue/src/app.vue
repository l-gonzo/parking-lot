<template>
    <div class="container-fluid">
        <div>ITF-14 barcode</div>
        <wj-barcode-itf14 :value="theValue"></wj-barcode-itf14>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("98765432109213");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-itf14 {
    width: 340px;
    height: 90px;
}
</style>