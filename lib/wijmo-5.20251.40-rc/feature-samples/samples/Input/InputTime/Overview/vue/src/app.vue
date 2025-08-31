<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="theInputDate">InputDate:</label>
            <wj-input-date id="theInputDate" :value="value" :valueChanged='onValueChanged'></wj-input-date>
        </div>
        <div class="form-group">
            <label for="theInputTime">InputTime:</label>
            <wj-input-time id="theInputTime" :value="value" :format="'h:mm tt'" :min="'9:00'" :max="'17:00'" :step="30"
                :isEditable="true" :initialized='onValueChanged' :valueChanged='onValueChanged'></wj-input-time>
        </div>
        <p>
            The current date/time is: <b>{{ formatDateTime(date) }}</b>.
        </p>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

const date = ref(new Date());
date.value.setHours(17, 30, 0);

function onValueChanged(s) {
    date.value = s.value;
}

function formatDateTime(value) {
    return wijmo.Globalize.format(value, "F");
}
</script>

<style>
label {
    width: 120px;
    text-align: right;
    margin-right: 3px;
}

body {
    margin-bottom: 36px;
}
</style>