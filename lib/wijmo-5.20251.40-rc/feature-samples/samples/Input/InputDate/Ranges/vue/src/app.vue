<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theInputDate">InputDate</label>
            <wj-input-date id="theInputDate" :format="'MMM dd, yyyy'" :min="firstDay" :max="lastDay">
            </wj-input-date>
        </div>
    </main>
</template>

<script setup>
import { ref } from "vue";

let curr = new Date();

const firstDay = ref(new Date(curr.setDate(curr.getDate() - curr.getDay())));
const lastDay = ref(new Date(curr.setDate(curr.getDate() - curr.getDay() + 6)));
</script>

<style>
label {
    width: 120px;
    text-align: right;
    margin-right: 3px;
}

body {
    margin-bottom: 24px;
}
</style>