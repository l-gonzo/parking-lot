<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theAutoComplete">AutoComplete:</label>
            <wj-auto-complete id="theAutoComplete" :displayMemberPath="'country'"
                :searchMemberPath="'country,continent'" :itemsSource="data">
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
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>