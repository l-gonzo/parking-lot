<template>
    <main class="container-fluid">
        <div v-for="(fmt, index) in ['n0', 'n2', 'c0', 'c2', 'p0', 'p2']" :key="index" class="form-group">
            <label for="theInputNumberF{{index}}">{{ fmt }}:</label>
            <wj-input-number id="theInputNumberF{{index}}" :format="fmt"></wj-input-number>
        </div>
    </main>
</template>

<script setup>
import { ref } from "vue";

null;
</script>

<style>
label {
    width: 80px;
    text-align: right;
    margin-right: 3px;
}

body {
    margin-bottom: 24px;
}
</style>