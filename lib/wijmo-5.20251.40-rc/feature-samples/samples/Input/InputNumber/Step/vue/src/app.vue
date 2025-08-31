<template>
    <main class="container-fluid">
        <div v-for="(fmt, index) in ['n0', 'n2', 'c0', 'c2', 'p0', 'p2']" :key="index" class="form-group">
            <template v-if="step = fmt[0] == 'p' ? 0.1 : (index + 1)">
                <label for="theInputNumberF{{index}}">Step {{ step }}:</label>
                <wj-input-number id="theInputNumberF{{index}}" :format="fmt" :step="step">
                </wj-input-number>
            </template>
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