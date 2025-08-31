<template>
    <main class="container-fluid">
        <wj-input-date :itemValidator="validator" v-model:value="dateValue" :initialized="customizeCalendar"></wj-input-date>
        <div>
            The current date is <b>{{ formatDateTime(dateValue) }}</b>.
        </div>
    </main>
</template>

<script setup>
import { getHoliday } from "./data";
import { ref } from "vue";

const theInputDate = ref({});
const dateValue = ref(new Date());

function customizeCalendar(date) {
    theInputDate.value = date;
    date.calendar.formatItem.addHandler((sender, e) => {
        let weekday = e.data.getDay(),
            holiday = getHoliday(e.data);

        wijmo.toggleClass(e.item, "date-weekend", weekday == 0 || weekday == 6);
        wijmo.toggleClass(e.item, "date-holiday", holiday != null);
        e.item.title = holiday || "";
    });
}

function validator(date) {
    return date.getDay() % 6 != 0 && !getHoliday(date);
}

function formatDateTime(value) {
    return wijmo.Globalize.format(value, "D");
}
</script>

<style>
.wj-calendar {
    max-width: 21em;
}

.wj-calendar .wj-header {
    color: white;
    background: #737680;
}

.wj-calendar .date-holiday:not(.wj-state-selected) {
    font-weight: bold;
    color: #1F8016;
    background: #f0fff0;
    outline: 2pt solid #1F8016;
}

.wj-calendar .date-weekend:not(.wj-state-selected) {
    background-color: #d8ffa6;
}

body {
    margin-bottom: 36px;
}
</style>