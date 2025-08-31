<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theCombo">Select an item:</label>
            <wj-combo-box id="theCombo" :displayMemberPath="'country'" :selectedValuePath="'sales'" :itemsSource="data"
                :initialized="initCombo" :selectedIndexChanged="indexChanged"></wj-combo-box>
        </div>
        <p>
            The current text is: <b>{{ text }}</b>.
        </p>
        <p>
            The selectedIndex is: <b>{{ theCombo.selectedIndex }}</b>.
        </p>
        <p>
            The selectedValue is: <b>{{ formatCurrency(theCombo.selectedValue) }}</b>.
        </p>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const theCombo = ref({});
const text = ref("");
const data = ref(getData());

function initCombo(combo) {
    theCombo.value = combo;
    text.value = combo.text;
}

function indexChanged(sender, e) {
    text.value = sender.text;
}

function formatCurrency(number) {
    return wijmo.Globalize.format(number, "c");
}
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}
</style>