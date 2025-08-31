<template>
    <div class="container-fluid">
        <!-- Settings -->
        <div class="panel-group" id="settings">
            <div class="panel panel-default">
                <div id="settingsBody" class="panel-collapse collapse in">
                    <div class="panel-body">
                        <ul class="list-inline">
                            <li>
                                <label>Reversal Amount</label>
                                <wj-input-number :value="options.kagi.reversalAmount" :min="0" :step="1" format="'n0'"
                                    :valueChanged="reversalAmountChanged" :initialized="initlizeInput">
                                </wj-input-number>
                            </li>
                            <li>
                                <wj-menu :header="'Range Mode'" :value="options.kagi.rangeMode" :itemClicked="rmClick">
                                    <wj-menu-item value="Fixed">Fixed</wj-menu-item>
                                    <wj-menu-item value="ATR">Average True Range</wj-menu-item>
                                    <wj-menu-item value="Percentage">Percentage</wj-menu-item>
                                </wj-menu>
                            </li>
                            <li>
                                <wj-menu :header="'Data Fields'" :value="options.kagi.fields"
                                    :itemClicked="fieldsClick">
                                    <wj-menu-item :value="'High'">High</wj-menu-item>
                                    <wj-menu-item :value="'Low'">Low</wj-menu-item>
                                    <wj-menu-item :value="'Open'">Open</wj-menu-item>
                                    <wj-menu-item :value="'Close'">Close</wj-menu-item>
                                    <wj-menu-item :value="'HighLow'">High/Low</wj-menu-item>
                                    <wj-menu-item :value="'HL2'">HL Avg.</wj-menu-item>
                                    <wj-menu-item :value="'HLC3'">HLC Avg.</wj-menu-item>
                                    <wj-menu-item :value="'HLOC4'">HLOC Avg.</wj-menu-item>
                                </wj-menu>
                            </li>
                        </ul>
                        <ul class="list-inline">
                            <li>
                                <label>Stroke</label>
                                <wj-input-color :value="style.stroke" :valueChanged="strokeOptionChanged">
                                </wj-input-color>
                            </li>
                            <li>
                                <label>Alt. Stroke</label>
                                <wj-input-color :value="altStyle.stroke" :valueChanged="altStrokeOptionChanged">
                                </wj-input-color>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <!-- FinancialChart -->
        <wj-financial-chart :initialized="initializeChart" :itemsSource="data" bindingX="date" chartType="Kagi"
            :tooltipContent="tooltip" :options="options">
            <wj-financial-chart-series binding="high,low,open,close" name="Facebook" :style="style"
                :altStyle="altStyle">
            </wj-financial-chart-series>
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
        </wj-financial-chart>
    </div>
</template>

<script setup>
import { getData } from "./data";
import * as core from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(getData());
const options = ref({
    kagi: {
        reversalAmount: 1,
        rangeMode: "Fixed",
        fields: "Close",
    },
});
const fieldsText = ref("Close");
const style = ref({
    stroke: "rgb(136, 189, 230)",
});
const altStyle = ref({
    stroke: "rgb(136, 189, 230)",
});
const theChart = ref(null);
const ser = ref(null);
const inputNumber = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
    ser.value = flex.series[0];
}

function initlizeInput(flex) {
    inputNumber.value = flex;
}

function rmClick(menu) {
    if (menu.selectedItem) {
        let selectedValue = menu.selectedItem.value;
        options.value.kagi.rangeMode = selectedValue;

        var reversalInput = inputNumber.value;
        if (selectedValue === "Percentage") {
            reversalInput.format = "p0";
            reversalInput.min = 0;
            reversalInput.max = 1;
            reversalInput.value = core.clamp(reversalInput.value, 0, 0.05);
            reversalInput.step = 0.05;
        } else if (selectedValue === "ATR") {
            reversalInput.format = "n0";
            reversalInput.min = 2;
            reversalInput.max = data.value.length - 2;
            reversalInput.value = core.clamp(reversalInput.value, 14, data.value.length - 2);
            reversalInput.step = 1;
        } else {
            reversalInput.format = "n0";
            reversalInput.min = 1;
            reversalInput.max = null;
            reversalInput.value = 1;
            reversalInput.step = 1;
        }
    }
    optionChanged();
}

function fieldsClick(menu) {
    if (menu.selectedItem) {
        options.value.kagi.fields = menu.selectedItem.value;
    }
    optionChanged();
}

function tooltip(ht) {
    var date = ht.item && ht.item.date ? ht.item.date : null,
        content = "";
    //
    if (core.isDate(date)) {
        date = core.Globalize.formatDate(date, "MM/dd/yy");
    }
    if (ht && ht.item) {
        content = "<b>" + ht.name + "</b><br/>" + "Date: " + date + "<br/>" + "Open: " + core.Globalize.format(ht.item.open, "n2") + "<br/>" + "High: " + core.Globalize.format(ht.item.high, "n2") + "<br/>" + "Low: " + core.Globalize.format(ht.item.low, "n2") + "<br/>" + "Close: " + core.Globalize.format(ht.item.close, "n2") + "<br/>" + "Volume: " + core.Globalize.format(ht.item.volume, "n0");
    }
    return content;
}

function strokeOptionChanged(input) {
    style.value.stroke = input.value;
    ser.value.style.stroke = input.value;
    optionChanged();
}

function altStrokeOptionChanged(input) {
    altStyle.value.stroke = input.value;
    optionChanged();
}

function optionChanged() {
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function reversalAmountChanged(input) {
    if (input.value < input.min || (input.max && input.value > input.max)) {
        return;
    }
    options.value.kagi.reversalAmount = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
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