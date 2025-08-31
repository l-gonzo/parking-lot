<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theInputDateRange">InputDateRange: </label>
            <wj-input-date-range id="theInputDateRange" :alwaysShowCalendar="true" :predefinedRanges="predefinedRanges"
                v-model:value="rangeStart" v-model:rangeEnd="rangeEnd" :closeOnSelection="closeOnSelection"
                :monthCount="monthCount" :weeksBefore="weeksBefore" :weeksAfter="weeksAfter" :handleWheel="false">
            </wj-input-date-range>
        </div>
        <div class="params">
            <div>
                <label for="closeOnSelection">closeOnSelection</label>
                <input type="checkbox" id="closeOnSelection" v-model="closeOnSelection" />
            </div>
            <div>
                <label>monthCount</label>
                <wj-input-number :step="1" :min="1" v-model="monthCount"></wj-input-number>
            </div>
            <div>
                <label>weeksBefore</label>
                <wj-input-number :step="1" :min="0" v-model="weeksBefore"></wj-input-number>
            </div>
            <div>
                <label>weeksAfter</label>
                <wj-input-number :step="1" :min="0" v-model="weeksAfter"></wj-input-number>
            </div>
        </div>
        <p>
            The current range is: <b>from {{ formatDate(rangeStart, 'd') }} to {{ formatDate(rangeEnd, 'd') }}</b>
        </p>
    </main>
</template>

<script setup>
import { DateTime, Globalize } from "@mescius/wijmo";
import { ref } from "vue";

const rangeStart = ref(new Date());
const rangeEnd = ref(DateTime.addDays(new Date(), 2));
const predefinedRanges = ref(getPredefinedRanges());
const closeOnSelection = ref(true);
const monthCount = ref(2);
const weeksBefore = ref(0);
const weeksAfter = ref(0);

function getPredefinedRanges() {
    let dt = DateTime,
        now = new Date();
    return {
        // custom
        "Custom Range": null,

        // days
        //'Today': [now, now],
        //'Yesterday': [dt.addDays(now, -1), dt.addDays(now, -1)],
        //'Tomorrow': [dt.addDays(now, +1), dt.addDays(now, +1)],

        // weeks
        "This Week": [dt.weekFirst(now), dt.weekLast(now)],
        "Last Week": [dt.weekFirst(dt.addDays(now, -7)), dt.weekLast(dt.addDays(now, -7))],
        "Next Week": [dt.weekFirst(dt.addDays(now, +7)), dt.weekLast(dt.addDays(now, +7))],

        // months
        "This Month": [dt.monthFirst(now), dt.monthLast(now)],
        "Last Month": [dt.monthFirst(dt.addMonths(now, -1)), dt.monthLast(dt.addMonths(now, -1))],
        "Next Month": [dt.monthFirst(dt.addMonths(now, +1)), dt.monthLast(dt.addMonths(now, +1))],

        // years
        "This Year": [dt.yearFirst(now), dt.yearLast(now)],
        "Last Year": [dt.addYears(dt.yearFirst(now), -1), dt.addYears(dt.yearLast(now), -1)],
        "Next Year": [dt.addYears(dt.yearFirst(now), +1), dt.addYears(dt.yearLast(now), +1)],
    };
}

function formatDate(value, format) {
    return Globalize.formatDate(value, format);
}
</script>

<style>
.wj-inputnumber {
    width: 10em;
}

.params>div {
    margin-bottom: 0.5em;
}

label {
    width: 10em;
    text-align: right;
    margin-right: 0.5em;
}

body {
    margin-bottom: 36px;
}
</style>