<template>
    <main class="container-fluid">
        <div class="form-group">
            <label for="theComboString">Strings:</label>
            <wj-combo-box id="theComboString" :itemsSource="strings" :initialized="initComboString" v-model:selectedIndex="defaultIndex1">
            </wj-combo-box>
        </div>
        <p>
            The current value is:
            <b>{{ theComboString.selectedValue }}</b>.
        </p>

        <hr />

        <div class="form-group">
            <label for="theComboObject">Objects:</label>
            <wj-combo-box id="theComboObject" :displayMemberPath="'country'" :itemsSource="objects"
                :initialized="initComboObject" v-model:selectedIndex="defaultIndex2">
            </wj-combo-box>
        </div>
        <p>
            The current value is:
            <b v-if="theComboObject.selectedValue">
                {{ theComboObject.selectedValue.country }}
                (sales: {{ formatCurrency(theComboObject.selectedValue.sales) }},
                expenses {{ formatCurrency(theComboObject.selectedValue.expenses) }})
            </b>
        </p>
    </main>
</template>

<script setup>
import { getCountries, getData } from "./data";
import { ref } from "vue";

const strings = ref(getCountries());
const objects = ref(getData());
const theComboString = ref({});
const theComboObject = ref({
    selectedValue: {},
});
const defaultIndex1 = ref(0);
const defaultIndex2 = ref(0);

function initComboString(combo) {
    theComboString.value = combo;
}

function initComboObject(combo) {
    theComboObject.value = combo;
}

function formatCurrency(number) {
    return wijmo.Globalize.format(number, "c0");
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