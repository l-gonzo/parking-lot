<template>
    <div class="container-fluid">
        <label>
            Include Headers
            <input type="checkbox" v-model="includeHeaders" />
        </label>
        <wj-flex-grid ref="flexGrid" :itemsSource="data" :copying="copying" :pasting="pasting">
        </wj-flex-grid>
    </div>
</template>

<script setup>
import { Clipboard } from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const includeHeaders = ref(true);
const hasHeaders = ref(false);

function copying(s, e) {
    hasHeaders.value = includeHeaders.value;
    if (hasHeaders.value) {
        // copy text with headers and copyright notice to clipboard
        let text = s.getClipString(null, false, true, false);
        text = text + "\r\n(c) 2019 MESCIUS inc";

        // put text with headers on the clipboard
        Clipboard.copy(text);

        // prevent the grid from overwriting our clipboard content
        e.cancel = true;
    }
}

function pasting(s, e) {
    if (hasHeaders.value) {
        e.cancel = true;
    }
}
</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 350px;
}
</style>