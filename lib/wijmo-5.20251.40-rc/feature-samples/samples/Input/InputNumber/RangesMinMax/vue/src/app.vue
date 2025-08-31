<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theInputNumber">Guests</label>
            <wj-input-number id="theInputNumber" :format="'n0'" :value="1" :min="1" :max="5" :step="1">
            </wj-input-number>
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