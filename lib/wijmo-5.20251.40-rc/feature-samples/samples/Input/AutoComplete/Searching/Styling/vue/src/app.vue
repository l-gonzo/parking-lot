<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theAutoComplete">AutoComplete:</label>
            <wj-auto-complete id="theAutoComplete" :displayMemberPath="'country'" :itemsSource="data">
            </wj-auto-complete>
        </div>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
.wj-state-match {
    border: 1px solid green;
    background: #e0ffe0;
}

label {
    margin-right: 3px;
}
</style>