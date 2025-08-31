<template>
    <div class="container-fluid">
        <div class="form-check">
            <label for="clearIncomplete" class="form-check-label">Clear Incomplete:</label>
            <input id="clearIncomplete" class="form-check-input" type="checkbox" v-model="clearIncomplete">
        </div>

        <wj-input-mask :mask="'000-00-0000'" :placeholder="'SSN'" :isRequired="false" :value="''"
            :valueChanged="validateMask" :lostFocus="lostFocus"></wj-input-mask>

        <wj-input-mask :mask="'00000'" :placeholder="'Zip Code'" :isRequired="false" :value="''"
            :valueChanged="validateMask" :lostFocus="lostFocus"></wj-input-mask>

        <wj-input-mask :mask="'00000-0000'" :placeholder="'Zip Code + 4'" :isRequired="false" :value="''"
            :valueChanged="validateMask" :lostFocus="lostFocus"></wj-input-mask>

        <wj-input-mask :mask="'(999) 000-0000'" :placeholder="'Phone Number'" :isRequired="false" :value="''"
            :valueChanged="validateMask" :lostFocus="lostFocus"></wj-input-mask>
    </div>
</template>

<script setup>
import { ref } from "vue";

const clearIncomplete = ref(true);

function validateMask(ctrl) {
    wijmo.toggleClass(ctrl.hostElement, "state-invalid", !ctrl.maskFull);
}

function lostFocus(ctrl) {
    if (!ctrl.maskFull && !ctrl.isRequired && clearIncomplete.value) {
        ctrl.value = "";
    }
}
</script>

<style>
.container-fluid .state-invalid {
    color: red;
}

label {
    width: 180px;
    text-align: right;
}

.container-fluid .wj-inputmask {
    margin-right: 3px;
}

body {
    margin-bottom: 24px;
}
</style>