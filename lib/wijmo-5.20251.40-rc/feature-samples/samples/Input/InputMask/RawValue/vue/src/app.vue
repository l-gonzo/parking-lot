<template>
    <div class="container-fluid">
        <div class="form-group">
            <label for="theSSN">Social Security Number</label>
            <wj-input-mask id="theSSN" :mask="'000-00-0000'" :valueChanged="onValueChanged"></wj-input-mask>
            <span v-if="theSSNRawValue"> rawValue: {{ theSSNRawValue }}</span>
        </div>

        <div class="form-group">
            <label for="theZip">Zip Code</label>
            <wj-input-mask id="theZip" :mask="'00000'" :valueChanged="onValueChanged"></wj-input-mask>
            <span v-if="theZipRawValue"> rawValue: {{ theZipRawValue }}</span>
        </div>

        <div class="form-group">
            <label for="theZip4">Zip Code + 4</label>
            <wj-input-mask id="theZip4" :mask="'00000-0000'" :valueChanged="onValueChanged"></wj-input-mask>
            <span v-if="theZip4RawValue"> rawValue: {{ theZip4RawValue }}</span>
        </div>

        <div class="form-group">
            <label for="thePhone">Phone Number</label>
            <wj-input-mask id="thePhone" :mask="'(999) 000-0000'" :valueChanged="onValueChanged"></wj-input-mask>
            <span v-if="thePhoneRawValue"> rawValue: {{ thePhoneRawValue }}</span>
        </div>
    </div>
</template>

<script setup>
import { ref } from "vue";

const thePhoneRawValue = ref("");
const theZipRawValue = ref("");
const theZip4RawValue = ref("");
const theSSNRawValue = ref("");

function onValueChanged(s) {
    let key = s.hostElement.id + "RawValue";
    if (key == "theSSNRawValue") theSSNRawValue.value = s.rawValue;
    else if (key === "theZipRawValue") theZipRawValue.value = s.rawValue;
    else if (key === "theZip4RawValue") theZip4RawValue.value = s.rawValue;
    else if (key === "thePhoneRawValue") thePhoneRawValue.value = s.rawValue;
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    width: 180px;
    text-align: right;
    margin-right: 3px;
}
</style>