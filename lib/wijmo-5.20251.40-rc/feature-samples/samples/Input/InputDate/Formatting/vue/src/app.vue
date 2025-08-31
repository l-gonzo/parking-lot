<template>
    <main class="container-fluid">
        <div v-for="(fmt, index) in ['d', 'D', 'M', 'd/M/yy', 'MMMM dd, yyyy']" :key="index" class="form-group">
            <label for="theInputDateF{{index}}">{{ fmt }}:</label>
            <wj-input-date id="theInputDateF{{index}}" :format="fmt"></wj-input-date>
        </div>
    </main>
</template>

<script setup>
import { ref } from "vue";

null;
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