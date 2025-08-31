<template>
    <main class="container-fluid">
        <wj-calendar :initialized="initCalendar" :formatItem="formatItem" :itemValidator="validator" v-model:value="date">
        </wj-calendar>
        <div>
            The current date is <b>{{ formatDate(theCalendar.value) }}</b>.
        </div>
    </main>
</template>

<script setup>
import { getHolidays } from "./data";
import { ref } from "vue";

const theCalendar = ref({});
const holidays = ref(getHolidays());
const date = ref(new Date());

function initCalendar(calendar) {
    theCalendar.value = calendar;
}

function formatItem(s, e) {
    // apply styles to weekends and holidays
    let weekday = e.data.getDay(),
        holiday = _getHoliday(e.data);

    wijmo.toggleClass(e.item, "date-weekend", weekday == 0 || weekday == 6);
    wijmo.toggleClass(e.item, "date-holiday", holiday != null);
    e.item.title = holiday || "";
}

function validator(date) {
    return date.getDay() % 6 != 0 && !_getHoliday(date);
}

function _getHoliday(date) {
    let day = date.getDate(),
        month = date.getMonth() + 1,
        holiday = holidays.value[month + "/" + day];
    //
    if (!holiday) {
        let weekDay = date.getDay(),
            weekNum = Math.floor((day - 1) / 7) + 1;
        holiday = holidays.value[month + "/" + weekNum + "/" + weekDay];
    }
    //
    return holiday;
}

function formatDate(time) {
    return wijmo.Globalize.format(time, "D");
}
</script>

<style>
.container-fluid .wj-calendar {
    display: inline-block;
}

.container-fluid .wj-calendar td {
    padding: 4px 6px 3px 6px;
}

.container-fluid .wj-calendar .wj-header {
    color: white;
    background: #737680;
}

.container-fluid .wj-calendar .date-holiday:not(.wj-state-selected) {
    font-weight: bold;
    color: #1F8016;
    background: #f0fff0;
    outline: 2pt solid #1F8016;
}

.container-fluid .wj-calendar .date-weekend:not(.wj-state-selected) {
    background-color: #d8ffa6;
}

body {
    margin-bottom: 36px;
}
</style>