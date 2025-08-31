<template>
    <div class="container-fluid">
        <!-- Settings -->
        <div class="panel-group" id="settingsShort">
            <div class="panel panel-default">
                <div id="settingsBody" class="panel-collapse collapse in">
                    <div class="panel-body">
                        <!-- Overlay Selector -->
                        <ul class="list-inline">
                            <li>
                                <label>Overlay</label>
                                <wj-combo-box :itemsSource="overlays" selectedValuePath="abbreviation"
                                    displayMemberPath="name" :selectedValue="selectedOverlay"
                                    :textChanged="overlayChanged">
                                </wj-combo-box>
                            </li>
                        </ul>

                        <!-- Bollinger Bands Properties -->
                        <ul class="list-inline" v-show="selectedOverlay === 'bollinger'">
                            <li>
                                <label>Period</label>
                                <wj-input-number :valueChanged="bpChanged" :value="20" :min="2"
                                    :max="data.length > 0 ? data.length - 1 : properties.bollingerPeriod" :step="1"
                                    format="n0">
                                </wj-input-number>
                            </li>
                            <li>
                                <label>Multiplier</label>
                                <wj-input-number :valueChanged="bmChanged" :value="2" :min="1" :max="100" :step="1"
                                    format="n0">
                                </wj-input-number>
                            </li>
                        </ul>

                        <!-- Envelope Properties -->
                        <ul class="list-inline" v-show="selectedOverlay === 'envelopes'">
                            <li>
                                <label>Period</label>
                                <wj-input-number :valueChanged="epChanged" :value="20" :min="2"
                                    :max="data.length > 0 ? data.length - 1 : properties.envelopePeriod" :step="1"
                                    format="n0">
                                </wj-input-number>
                            </li>
                            <li>
                                <label>Size</label>
                                <wj-input-number :valueChanged="esChanged" :value="0.03" :min="0" :max="1" :step="0.01"
                                    format="p0">
                                </wj-input-number>
                            </li>
                            <li>
                                <wj-menu :header="'Type'" :value="properties.envelopeType" :itemClicked="typeChanged">
                                    <wj-menu-item :value="'Simple'">Simple</wj-menu-item>
                                    <wj-menu-item :value="'Exponential'">Exponential</wj-menu-item>
                                </wj-menu>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <!-- overlays Chart -->
        <wj-financial-chart :itemsSource="data" bindingX="date" :tooltipContent="tooltip" chartType="Candlestick">
            <wj-flex-chart-legend position="Bottom"></wj-flex-chart-legend>
            <wj-financial-chart-series binding="high,low,open,close" name="Box Inc">
            </wj-financial-chart-series>
            <wj-flex-chart-bollinger-bands binding="close" name="Bollinger Bands" :period="properties.bollingerPeriod"
                :multiplier="properties.bollingerMultiplier"
                :visibility="selectedOverlay === 'bollinger' ? 'Visible' : 'Hidden'">
            </wj-flex-chart-bollinger-bands>
            <wj-flex-chart-envelopes binding="close" name="Envelopes" :period="properties.envelopePeriod"
                :type="properties.envelopeType" :size="properties.envelopeSize"
                :visibility="selectedOverlay === 'envelopes' ? 'Visible' : 'Hidden'">
            </wj-flex-chart-envelopes>
        </wj-financial-chart>
    </div>
</template>

<script setup>
import { getData, getOverlays } from "./data";
import * as wjChart from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const overlays = ref(getOverlays());
const selectedOverlay = ref("bollinger");
const properties = ref({
    // Bollinger Bands
    bollingerPeriod: 20,
    bollingerMultiplier: 2,

    // Moving Average Envelopes
    envelopePeriod: 20,
    envelopeType: "Simple",
    envelopeSize: 0.03,
});

function overlayChanged(combo) {
    selectedOverlay.value = combo.selectedValue;
}

function typeChanged(menu) {
    properties.value.envelopeType = menu.selectedValue;
}

function bpChanged(input) {
    if (input.value < input.min || input.value > input.max) {
        return;
    }
    properties.value.bollingerPeriod = input.value;
}

function bmChanged(input) {
    if (input.value < input.min || input.value > input.max) {
        return;
    }
    properties.value.bollingerMultiplier = input.value;
}

function esChanged(input) {
    if (input.value < input.min || input.value > input.max) {
        return;
    }
    properties.value.envelopeSize = input.value;
}

function epChanged(input) {
    if (input.value < input.min || input.value > input.max) {
        return;
    }
    properties.value.envelopePeriod = input.value;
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