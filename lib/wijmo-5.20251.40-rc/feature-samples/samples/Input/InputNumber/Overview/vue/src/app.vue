<template>
    <main class="container-fluid">
        <p>
            For example, here is an InputNumber with default settings:
        </p>
        <div class="form-group">
            <label for="theNumber">InputNumber</label>
            <wj-input-number v-model="theValue" id="theNumber"></wj-input-number>
        </div>
        <div>
            The current value is <b>{{ theValue }}</b>.
        </div>

        <hr />

        <p>
            By default, InputNumber values are required, so you can't delete the entire content of the control. If you
            want to enter a number that is optional, set the <b>isRequired</b> property to false:
        </p>
        <div class="form-group">
            <label for="theNumberNotRequired">Not Required</label>
            <wj-input-number id="theNumberNotRequired" :isRequired=false :value=null
                placeholder="Your age (optional)"></wj-input-number>
        </div>
    </main>
</template>

<script setup>
import { ref } from "vue";

const theValue = ref(0);
</script>

<style>
label {
    width: 100px;
    text-align: right;
    margin-right: 3px;
}

body {
    margin-bottom: 36px;
}
</style>