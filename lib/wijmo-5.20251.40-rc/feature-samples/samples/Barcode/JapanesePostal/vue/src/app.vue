<template>
    <div class="container-fluid">
        <div>Japanese Postal barcode</div>
        <wj-barcode-japanese-postal :value="theValue"></wj-barcode-japanese-postal>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("6540123789-A-K-Z");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-japanese-postal {
    width: 280px;
}
</style>