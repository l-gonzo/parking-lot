<template>
    <main class="container-fluid">
        <wj-calendar :initialized="initCalendar" v-model:value="date">
        </wj-calendar>
        <div>
            The current date is <b>{{ formatDate(theCalendar.value) }}</b>.
        </div>
    </main>
</template>

<script setup>
import { ref } from "vue";

const theCalendar = ref({});
const date = ref(new Date());

function initCalendar(calendar) {
    theCalendar.value = calendar;
}

function formatDate(time) {
    return wijmo.Globalize.format(time, "D");
}
</script>

<style>
.container-fluid .wj-calendar {
    width: 28em;
}

body {
    margin-bottom: 36px;
}
</style>