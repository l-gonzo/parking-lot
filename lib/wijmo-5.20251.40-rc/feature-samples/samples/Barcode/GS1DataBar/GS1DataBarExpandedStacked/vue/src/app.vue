<template>
    <div class="container-fluid">
        <div>GS1 DataBar Expanded Stacked barcode</div>
        <wj-barcode-gs1-data-bar-expanded-stacked :value="theValue" :autoWidthZoom="2">
        </wj-barcode-gs1-data-bar-expanded-stacked>
    </div>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref("(01)00012345678905(10)ABC123");
</script>

<style>
@import './node_modules/@mescius/wijmo.styles/wijmo.css';

body {
    margin-bottom: 36px;
}

.wj-barcode-gs1databar-expanded-stacked {
    height: 120px;
}
</style>