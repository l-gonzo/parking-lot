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
                <table class="table table-condensed">
                    <thead>
                        <tr>
                            <th>format</th>
                            <th>description</th>
                            <th>result</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item of dateSamples" :key="item.id">
                            <td>
                                <b>{{ item.format }}</b>
                            </td>
                            <td>{{ item.description }}</td>
                            <td>{{ formatDate(item.format) }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div class="panel panel-default">
            <div class="panel-heading">
                <h4 class="panel-title">Numbers</h4>
            </div>
            <div class="panel-body">
                <div class="form-group">
                    <label for="theValue">Value</label>
                    <wj-input-number id="theValue" :value="numValue" :valueChanged="numberValueChanged" :step="1">
                    </wj-input-number>
                </div>
                <div class="form-group">
                    <label for="thePrecision">Precision</label>
                    <wj-input-number id="thePrecision" :value="precision" :valueChanged="precisionValueChanged"
                        :step="1" :min="0" :max="10">
                    </wj-input-number>
                </div>
            </div>
            <div class="panel-body">
                <table class="table table-condensed">
                    <thead>
                        <tr>
                            <th>specifier</th>
                            <th>description</th>
                            <th class="text-right">result</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="item of numberSamples" :key="item.id">
                            <td>
                                <b>{{ item.specifier }}</b>
                            </td>
                            <td>{{ item.description }}</td>
                            <td class="text-right">{{ formatNumber(item.specifier) }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
//cultures
import "@mescius/wijmo.cultures/wijmo.culture.en-GB";
import "@mescius/wijmo.cultures/wijmo.culture.es";
import "@mescius/wijmo.cultures/wijmo.culture.de";
import "@mescius/wijmo.cultures/wijmo.culture.it";
import "@mescius/wijmo.cultures/wijmo.culture.fr";
import "@mescius/wijmo.cultures/wijmo.culture.pt";
import "@mescius/wijmo.cultures/wijmo.culture.ru";
import "@mescius/wijmo.cultures/wijmo.culture.ja";
import "@mescius/wijmo.cultures/wijmo.culture.ko";
import "@mescius/wijmo.cultures/wijmo.culture.zh";
import "@mescius/wijmo.cultures/wijmo.culture.en";
import { ref } from "vue";

const dateSamples = ref([
    { format: "d", description: "Short Date Pattern" },
    { format: "D", description: "Long Date Pattern" },
    { format: "f", description: "Full Date/Time Pattern (short time)" },
    { format: "F", description: "Full Date/Time Pattern (long time)" },
    { format: "t", description: "Short Time Pattern" },
    { format: "T", description: "Long Time Pattern" },
    { format: "'Q'Q yyyy", description: "Quarter/Year" },
    { format: "MMMM dd, yyyy", description: "Custom format" },
]);
const numberSamples = ref([
    { specifier: "n*", description: "Number" },
    { specifier: "n*,", description: "Number (thousands)" },
    { specifier: "n*,,", description: "Number (millions)" },
    { specifier: "f*", description: "Fixed-point" },
    { specifier: "g*", description: "General (no trailing zeros)" },
    { specifier: "d*", description: "Decimal (integers)" },
    { specifier: "x*", description: "Hexadecimal (integers)" },
    { specifier: "c*", description: "Currency" },
    {
        specifier: "c*€",
        description: "Currency (explicit currency symbol)",
    },
    { specifier: "c* ", description: "Currency (no currency symbol)" },
    { specifier: "p*", description: "Percent" },
]);
const numValue = ref(1234.5678);
const precision = ref(2);
const selectedValue = ref("en");

function formatDate(format) {
    return wijmo.Globalize.format(new Date(), format);
}

function formatNumber(specifier) {
    let format = specifier.replace("*", precision.value.toString());
    return wijmo.Globalize.format(numValue.value, format);
}

function cultureChanged(sender) {
    if (sender.selectedValue) {
        selectedValue.value = sender.selectedValue;
        wijmo.changeCulture(sender.selectedValue);
    }
}

function numberValueChanged(sender) {
    numValue.value = sender.value;
}

function precisionValueChanged(sender) {
    precision.value = sender.value;
}
</script>

<style>
body {
    margin-bottom: 24px;
}
</style>