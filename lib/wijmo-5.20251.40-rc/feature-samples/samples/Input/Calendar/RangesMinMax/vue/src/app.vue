<template>
    <main class="container-fluid">
        <wj-calendar :showHeader="false" :min="firstDay" :max="lastDay">
        </wj-calendar>
    </main>
</template>

<script setup>
import { ref } from "vue";

let curr = new Date();

const firstDay = ref(new Date(curr.setDate(curr.getDate() - curr.getDay())));
const lastDay = ref(new Date(curr.setDate(curr.getDate() - curr.getDay() + 6)));
</script>

<style>
.container-fluid .wj-calendar {
    display: inline-block;
}

.container-fluid .wj-calendar td {
    padding: 4px 6px 3px 6px;
}

body {
    margin-bottom: 24px;
}
</style>