<template>
    <main class="container-fluid">
        <p>
            For example, here is an InputDate with default settings:
        </p>
        <div class="form-group">
            <label for="theDate">InputDate</label>
            <wj-input-date id="theDate" v-model:value="dateValue" :initialized="initDate"></wj-input-date>
        </div>
        <div>
            <input id="theDatePCN" type="checkbox" v-model="theDate.preserveCalendarNavigation" />
            <span>Uncheck to always show selected date when dropdown calendar is reopened after 
                navigating to a different month. This sets the <b>preserveCalendarNavigation</b> property to false</span>. 
                By default, it is true.
        </div>
        <br>
        <div>
            The current date is <b>{{ formatDateTime(dateValue)  }}</b>.
        </div>

        <hr />

        <p>
            By default, InputDate values are required, so you can't delete the entire content of the control. If you
            want to enter dates that are optional, set the <b>isRequired</b> property to false:
        </p>
        <div class="form-group">
            <label for="theDateNotRequired">Not Required</label>
            <wj-input-date id="theDateNotRequired" :isRequired="false" :value="null"
                placeholder="Your birth date (optional)"></wj-input-date>
        </div>

        <hr />

        <p>
            By default, InputDate control is enabled and modifiable. If you want to prevent the control to be
            modifiable,
            set the <b>isReadOnly</b> property to true. Or to make the control disabled entirely,
            set the <b>isDisabled</b> property to true. In both cases it is recommended to hide the DropDown button by
            setting
            <b>showDropDownButton</b> property to false:
        </p>
        <div class="form-group">
            <label for="theDateReadOnly">ReadOnly</label>
            <wj-input-date id="theDateReadOnly" :isReadOnly="true" :showDropDownButton="false"
                :value="fixedDate"></wj-input-date>
        </div>
        <div class="form-group">
            <label for="theDateDisabled">Disabled</label>
            <wj-input-date id="theDateDisabled" :isDisabled="true" :showDropDownButton="false"
                :value="fixedDate"></wj-input-date>
        </div>

    </main>
</template>

<script setup>
import { ref } from "vue";

const theDate = ref({});
const dateValue = ref(new Date());
const fixedDate = ref(new Date("2011-11-08"));

function initDate(input) {
    theDate.value = input;
}

function formatDateTime(value) {
    return wijmo.Globalize.format(value, "D");
}
</script>

<style>
label {
    width: 100px;
    text-align: right;
    margin-right: 3px;
}

body {
    margin-bottom: 36px;
}
</style>