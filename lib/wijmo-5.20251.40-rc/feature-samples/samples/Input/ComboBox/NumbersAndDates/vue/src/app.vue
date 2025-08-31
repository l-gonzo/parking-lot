<template>
    <main class="container-fluid">
        <p>
            You can use ComboBoxes to select from lists of numbers:</p>
        <div class="form-group">
            <label>
                Select a number:
                <wj-combo-box :itemsSource="numbers" :selectedIndexChanged="numberChanged">
                </wj-combo-box>
            </label>
        </div>
        <p>
            You have selected this value: <b>{{ number }}</b>.
        </p>

        <hr />

        <p>
            You can use ComboBoxes to select from lists of dates.
            In this case, we use the <b>formatItem</b> event to
            format the date objects using Wijmo's <b>Globalize</b> class:</p>
        <div class="form-group">
            <label>
                Select a date:
                <wj-combo-box :itemsSource="dates" :formatItem="formatDateItem" :selectedIndexChanged="dateChanged">
                </wj-combo-box>
            </label>
        </div>
        <p>
            You have selected this date: <b>{{ formatDate(date) }}</b>.
        </p>
    </main>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

const numbers = ref([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71]);
const dates = ref([new Date(2019, 0, 1), new Date(2019, 1, 12), new Date(2019, 1, 22), new Date(2019, 4, 13), new Date(2019, 4, 24), new Date(2019, 8, 19)]);
const number = ref(numbers.value[0]);
const date = ref(dates.value[0]);

function formatDateItem(sender, e) {
    e.item.textContent = wijmo.Globalize.format(e.data, "d");
}

function numberChanged(sender) {
    number.value = sender.selectedValue;
}

function dateChanged(sender) {
    date.value = sender.selectedValue;
}

function formatDate(value, format) {
    return wijmo.Globalize.format(value, format);
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>