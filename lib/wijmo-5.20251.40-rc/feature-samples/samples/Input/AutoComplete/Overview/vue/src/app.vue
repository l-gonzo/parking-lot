<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theAutoComplete">AutoComplete:</label>
            <wj-auto-complete id="theAutoComplete" display-member-path="country" :items-source="data">
            </wj-auto-complete>
        </div>
        <div class="form-group">
            <label for="theCombo">ComboBox:</label>
            <wj-combo-box id="theCombo" display-member-path="country" :items-source="data">
            </wj-combo-box>
        </div>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>