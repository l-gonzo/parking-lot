<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="theInputDateTime">InputDateTime:</label>
            <wj-input-date-time id="theInputDateTime" v-model:value="date" :initialized="initDateTime" :format="format">
            </wj-input-date-time>
        </div>
        <div class="form-group">
            <label for="theFormatCombo">Format:</label>
            <wj-combo-box id="theFormatCombo" :itemsSource="formats" :isRequired="false" :isEditable="true"
                :selectedIndex="-1" :textChanged="textChanged">
            </wj-combo-box>
            <span>(default: "g")</span>
        </div>
        <p>
            The current date/time is:<b>{{ formatDateTime(date) }}</b>.
        </p>
        <div class="form-group">
            <label for="theInputDateTimeReadOnly">ReadOnly:</label>
            <wj-input-date-time id="theInputDateTimeReadOnly" :value="date" :format="format" :isReadOnly="true"
                :showDropDownButton="false">
            </wj-input-date-time>
        </div>
        <div class="form-group">
            <label for="withPlaceholder">with Placeholder:</label>
            <wj-input-date-time id="withPlaceholder" :value="null" :placeholder="'Select date and time'"
                :format="format">
            </wj-input-date-time>
        </div>
    </div>
</template>

<script setup>
import { Globalize } from "@mescius/wijmo";
import { ref } from "vue";

let date = new Date();
date.setHours(17, 30, 0);
const formats = ["g", "dd-MMM-yy hh:mm tt", "dd-MMMM HH:mm", "yyyy-MM-dd HH:mm:ss"];

const theInputDateTime = ref({});
const format = ref(formats[0]);
const theInputDateTimeReadOnly = ref(null);

function initDateTime(dateTime) {
    theInputDateTime.value = dateTime;
    theInputDateTimeReadOnly.value = dateTime;
}

function textChanged(sender) {
    format.value = sender.text || "g";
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