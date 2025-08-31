<template>
  <div class="container-fluid">
    <button class="btn btn-default" @click="format1">Show First Result</button>
    <button class="btn btn-default" @click="format2">Show Second Result</button>
  </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

null;

function format1() {
    let msg = wijmo.format("Welcome {name}! You have {miles:n0} miles in your account.", {
        name: "Joe",
        miles: 2332123,
    });
    alert(msg);
}

function format2() {
    let msg = wijmo.format("{name}, thanks for being a customer since {date:D}.", {
        name: "Joe",
        date: new Date(),
    });
    alert(msg);
}
</script>

