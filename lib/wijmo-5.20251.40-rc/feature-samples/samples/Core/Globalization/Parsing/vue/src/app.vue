<template>
    <div class="container-fluid">
        <p>
            <wj-menu :value="selectedValue" :header="'Culture'" :itemClicked="cultureChanged">
                <wj-menu-item :value="'en'">English (US)</wj-menu-item>
                <wj-menu-item :value="'en-GB'">English (UK)</wj-menu-item>
                <wj-menu-item :value="'es'">Spanish</wj-menu-item>
                <wj-menu-item :value="'de'">German</wj-menu-item>
                <wj-menu-item :value="'it'">Italian</wj-menu-item>
                <wj-menu-item :value="'fr'">French</wj-menu-item>
                <wj-menu-item :value="'pt'">Portuguese</wj-menu-item>
                <wj-menu-item :value="'ru'">Russian</wj-menu-item>
                <wj-menu-item :value="'ja'">Japanese</wj-menu-item>
                <wj-menu-item :value="'ko'">Korean</wj-menu-item>
                <wj-menu-item :value="'zh-CN'">Chinese</wj-menu-item>
            </wj-menu>
        </p>

        <div class="panel panel-default">
            <div class="panel-heading">
                <h4 class="panel-title">Dates</h4>
            </div>
            <div class="panel-body">
                <div class="form-group">
                    <label for="dateFormat">Input format:</label>
                    <input id="dateFormat" v-model="dateFormat">
                </div>

                <div class="form-group">
                    <label for="dateInput">Input string:</label>
                    <input id="dateInput" v-model="dateInput">
                </div>

                <button class="btn btn-default" @click="parseDate(dateInput, dateFormat)">
                    Parse Date
                </button>

                <span>{{ dateResult }}</span>
            </div>
        </div>

        <div class="panel panel-default">
            <div class="panel-heading">
                <h4 class="panel-title">Numbers</h4>
            </div>
            <div class="panel-body">
                <div class="form-group">
                    <label for="numberFormat">Input format:</label>
                    <input id="numberFormat" v-model="numberFormat">
                </div>

                <div class="form-group">
                    <label for="numberInput">Input string:</label>
                    <input id="numberInput" v-model="numberInput">
                </div>

                <button class="btn btn-default" @click="parseNumber(numberInput, numberFormat)">
                    Parse Number
                </button>

                <span>{{ numberResult }}</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
//cultures
import "@mescius/wijmo.cultures/wijmo.culture.en.js";
import "@mescius/wijmo.cultures/wijmo.culture.en-GB.js";
import "@mescius/wijmo.cultures/wijmo.culture.es.js";
import "@mescius/wijmo.cultures/wijmo.culture.de.js";
import "@mescius/wijmo.cultures/wijmo.culture.it.js";
import "@mescius/wijmo.cultures/wijmo.culture.fr.js";
import "@mescius/wijmo.cultures/wijmo.culture.pt.js";
import "@mescius/wijmo.cultures/wijmo.culture.ru.js";
import "@mescius/wijmo.cultures/wijmo.culture.ja.js";
import "@mescius/wijmo.cultures/wijmo.culture.ko.js";
import "@mescius/wijmo.cultures/wijmo.culture.zh.js";
import { ref } from "vue";

const selectedValue = ref("en");
const dateFormat = ref("d");
const dateInput = ref("12/31/2016");
const numberFormat = ref("n2");
const numberInput = ref("123.456");
const dateResult = ref("");
const numberResult = ref("");

wijmo.changeCulture(selectedValue.value);

function parseDate(value, format) {
    let result = wijmo.Globalize.parseDate(value, format);
    dateResult.value = wijmo.isDate(result) ? "Parsed OK: " + wijmo.Globalize.format(result, format) : "** Could not parse date... **";
}

function parseNumber(value, format) {
    let result = wijmo.Globalize.parseFloat(value, format);
    numberResult.value = wijmo.isNumber(result) ? "Parsed OK: " + wijmo.Globalize.format(result, format) : "** Could not parse number... **";
}

function cultureChanged(sender) {
    if (sender.selectedValue) {
        selectedValue.value = sender.selectedValue;
        wijmo.changeCulture(sender.selectedValue);
    }
}
</script>

<style>
body {
    margin-bottom: 24px;
}
</style>