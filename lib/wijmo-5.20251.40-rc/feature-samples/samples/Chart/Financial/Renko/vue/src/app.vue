<template>
    <div class="container-fluid">
        <!-- Settings -->
        <div class="panel-group" id="settings">
            <div class="panel panel-default">
                <div id="settingsBody" class="panel-collapse collapse in">
                    <div class="panel-body">
                        <ul class="list-inline">
                            <li>
                                <label>Box Size</label>
                                <wj-input-number :initialized="initializeInput" :value="options.renko.boxSize" :min="0"
                                    :step="1" format="n0" :valueChanged="boxSizeChanged">
                                </wj-input-number>
                            </li>
                            <li>
                                <wj-menu :header="'Range Mode'" :value="options.renko.rangeMode"
                                    :itemClicked="rangeModeChanged">
                                    <wj-menu-item :value="'Fixed'">Fixed</wj-menu-item>
                                    <wj-menu-item :value="'ATR'">Average True Range</wj-menu-item>
                                </wj-menu>
                            </li>
                            <li>
                                <wj-menu :header="'Data Fields'" :value="options.renko.fields"
                                    :itemClicked="fieldsChanged">
                                    <wj-menu-item :value="'High'">High</wj-menu-item>
                                    <wj-menu-item :value="'Low'">Low</wj-menu-item>
                                    <wj-menu-item :value="'Open'">Open</wj-menu-item>
                                    <wj-menu-item :value="'Close'">Close</wj-menu-item>
                                    <wj-menu-item :value="'HL2'">HL Avg.</wj-menu-item>
                                    <wj-menu-item :value="'HLC3'">HLC Avg.</wj-menu-item>
                                    <wj-menu-item :value="'HLOC4'">HLOC Avg.</wj-menu-item>
                                </wj-menu>
                            </li>
                        </ul>
                        <ul class="list-inline">
                            <li>
                                <label>Stroke</label>
                                <wj-input-color :value="style.stroke" :valueChanged="strokeChanged">
                                </wj-input-color>
                            </li>
                            <li>
                                <label>Alt. Stroke</label>
                                <wj-input-color :value="altStyle.stroke" :valueChanged="altStrokeChanged">
                                </wj-input-color>
                            </li>
                        </ul>
                        <ul class="list-inline">
                            <li>
                                <label>Fill</label>
                                <wj-input-color :value="style.fill" :valueChanged="fillChanged">
                                </wj-input-color>
                            </li>
                            <li>
                                <label>Alt. Fill</label>
                                <wj-input-color :value="altStyle.fill" :valueChanged="altFillChanged">
                                </wj-input-color>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <!-- FinancialChart -->
        <wj-financial-chart :initialized="initializeChart" :itemsSource="data" bindingX="date" chartType="Renko"
            :options="options" :tooltipContent="tooltip">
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
    renko: {
        boxSize: 2,
        rangeMode: "Fixed",
        fields: "Close",
    },
});
const style = ref({
    stroke: "rgb(136, 189, 230)",
    fill: "rgba(136, 189, 230, 0.701961)",
});
const altStyle = ref({
    stroke: "rgb(136, 189, 230)",
    fill: "transparent",
});
const theChart = ref(null);
const ser = ref(null);
const inputNumber = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
    ser.value = flex.series[0];
}

function initializeInput(input) {
    inputNumber.value = input;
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

function strokeChanged(input) {
    style.value.stroke = input.value;
    ser.value.style.stroke = input.value;
    optionChanged();
}

function altStrokeChanged(input) {
    altStyle.value.stroke = input.value;
    ser.value.altStyle.stroke = input.value;
    optionChanged();
}

function fillChanged(input) {
    style.value.fill = input.value;
    ser.value.style.fill = input.value;
    optionChanged();
}

function altFillChanged(input) {
    altStyle.value.fill = input.value;
    ser.value.altStyle.fill = input.value;
    optionChanged();
}

function optionChanged() {
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function boxSizeChanged(input) {
    if (input.value < input.min || (input.max && input.value > input.max)) {
        return;
    }
    options.value.renko.boxSize = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function rangeModeChanged(menu) {
    var input = inputNumber.value;
    let selectedValue = menu.selectedItem.value;
    options.value.renko.rangeMode = selectedValue;
    if (selectedValue === "ATR") {
        input.format = "n0";
        input.min = 2;
        input.max = data.value.length - 2;
        input.value = core.clamp(input.value, 14, data.value.length - 2);
        input.step = 1;
    } else {
        input.format = "n0";
        input.min = 1;
        input.max = null;
        input.step = 1;
    }
    optionChanged();
}

function fieldsChanged(menu) {
    let selectedValue = menu.selectedItem.value;
    options.value.renko.fields = selectedValue;
    optionChanged();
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