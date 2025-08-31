<template>
    <div class="container-fluid">
        <div>QR code</div>
        <wj-barcode-qr-code :value="theValue"></wj-barcode-qr-code>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("https://en.wikipedia.org/wiki/QR_code");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-qrcode {
    width: 200px;
    height: 200px;
}
</style>