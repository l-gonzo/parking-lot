<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="delay">delay:</label>
            <wj-input-number id="delay" :value="theAutoComplete.delay" :min="0" :max="1500" :step="100"
                :valueChanged="onValueChanged">
            </wj-input-number>
        </div>
        <div class="form-group">
            <label for="minLength">minLength:</label>
            <wj-input-number id="minLength" :value="theAutoComplete.minLength" :min="1" :max="100" :step="1"
                :valueChanged="onValueChanged">
            </wj-input-number>
        </div>
        <div class="form-group">
            <label for="maxItems">maxItems:</label>
            <wj-input-number id="maxItems" :value="theAutoComplete.maxItems" :min="1" :max="12" :step="1"
                :valueChanged="onValueChanged">
            </wj-input-number>
        </div>
        <div class="form-group">
            <label for="theAutoComplete">AutoComplete:</label>
            <wj-auto-complete id="theAutoComplete" :displayMemberPath="'country'" :initialized="initAutoComplete"
                :searchMemberPath="'country,continent'" :itemsSource="data">
            </wj-auto-complete>
        </div>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const theAutoComplete = ref({
    delay: 500,
    minLength: 2,
    maxItems: 6,
});
const data = ref(getData());

function initAutoComplete(complete) {
    theAutoComplete.value = complete;
}

function onValueChanged(s) {
    theAutoComplete.value[s.hostElement.id] = s.value;
}
</script>

<style>
label {
    width: 150px;
    text-align: right;
    margin-right: 3px;
}

body {
    margin-bottom: 24px;
}
</style>