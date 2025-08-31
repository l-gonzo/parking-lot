<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="theInputDateTime">InputDateTime:</label>
            <wj-input-date-time id="theInputDateTime" v-model:value="date" :initialized="initDateTime"
                :itemValidator="validate">
            </wj-input-date-time>
            <span> (weekends are disabled)</span>
        </div>
        <p>
            The current date/time is:<b>{{ formatDateTime(date) }}</b>.
        </p>
    </div>
</template>

<script setup>
import { Globalize } from "@mescius/wijmo";
import { ref } from "vue";

const theInputDateTime = ref({});

let date = new Date();
date.setHours(17, 30, 0);

function initDateTime(dateTime) {
    theInputDateTime.value = dateTime;
}

function validate(date) {
    const weekday = date.getDay();
    return weekday != 0 && weekday != 6;
}

function formatDateTime(value) {
    return Globalize.format(value, "F");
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