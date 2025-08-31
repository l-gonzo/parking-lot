<template>
  <div class="container-fluid">
    <p>
      Click the button below to evaluate this template literal using
      Wijmo's <b>glbz</b> tag function that formats numbers and dates using
      Wijmo's <b>Globalize</b> class:
    </p>
    <pre>glbz\`Today is $‌\{new Date()}:d, and PI is $‌\{Math.PI}:n4.\`</pre>
    <button id="btn1" class="btn btn-default" @click="format1">
      Show Result
    </button>
    <pre id="result1">{{ result1 }}</pre>

    <p>
      This example shows how you can use quoted format strings for dates and times:
    </p>
    <pre>glbz\`Today is‌ $\{new Date()}:'dddd, MMMM dd'.\`</pre>
    <button id="btn2" class="btn btn-default" @click="format2">
      Show Result
    </button>
    <pre id="result2">{{ result2 }}</pre>
  </div>
</template>

<script setup>
import { glbz } from "@mescius/wijmo";
import { ref } from "vue";

const result1 = ref("");
const result2 = ref("");

function format1() {
    result1.value = glbz`Today is ${new Date()}:d, and PI is ${Math.PI}:n4.`;
}

function format2() {
    result2.value = glbz`Today is‌ ${new Date()}:'dddd, MMMM dd'.`;
}
</script>

