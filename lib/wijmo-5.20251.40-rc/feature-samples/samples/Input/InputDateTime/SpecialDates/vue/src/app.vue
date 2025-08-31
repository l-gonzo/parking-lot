<template>
    <div class="container-fluid">
        <p>
            Five working days following the current date are considered as some service days and are marked by light
            green color.
        </p>
        <div class="form-group">
            <label for="theInputDateTime">InputDateTime:</label>
            <wj-input-date-time id="theInputDateTime" v-model:value="date" :initialized="customizeCalendar">
            </wj-input-date-time>
        </div>
        <p>
            The current date/time is:<b>{{ formatDateTime(date) }}</b>.
        </p>
    </div>
</template>

<script setup>
import { Globalize } from "@mescius/wijmo";
import { ref } from "vue";

let date = new Date();
date.setHours(17, 30, 0);

const today = new Date();
today.setHours(0, 0, 0, 0);

const todayWeekday = today.getDay();
let shift;
switch (todayWeekday) {
    case 0:
        shift = 5;
        break;
    case 6:
        shift = 6;
        break;
    default:
        shift = 7;
}

const lastServiceDate = new Date();
lastServiceDate.setHours(0, 0, 0, 0);
lastServiceDate.setDate(lastServiceDate.getDate() + shift);

const theInputDateTime = ref({});

function customizeCalendar(sender) {
    theInputDateTime.value = sender;
    sender.calendar.formatItem.addHandler((s, e) => {
        const weekday = e.data.getDay();

        const isWeekend = weekday == 0 || weekday == 6;
        wijmo.toggleClass(e.item, "date-weekend", weekday == 0 || weekday == 6);

        const isOldDate = e.data < today;
        wijmo.toggleClass(e.item, "date-old", !isWeekend && isOldDate);

        // is one of the first five working days
        const isServiceDate = e.data > today && e.data <= lastServiceDate;
        wijmo.toggleClass(e.item, "date-available", !isWeekend && !isOldDate && isServiceDate);
    });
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

.wj-calendar .date-weekend {
    color: red;
}

.wj-calendar .date-old {
    background-color: #ddd;
}

.wj-calendar .date-available {
    background-color: #d8ffa6;
}
</style>