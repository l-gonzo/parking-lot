<template>
    <div class="container-fluid">
        <!-- Settings -->
        <div class="panel-group" id="settings">
            <div class="panel panel-default">
                <div id="settingsBody" class="panel-collapse collapse in">
                    <div class="panel-body">
                        <ul class="list-inline">
                            <li>
                                <!-- Symbol -->
                                <label>Symbol</label>
                                <wj-combo-box :itemsSource="comboData" displayMemberPath="name"
                                    selectedValuePath="symbol" :selectedValue="selectedSymbol"
                                    :selectedIndexChanged="selectedSymbolChanged">
                                </wj-combo-box>
                            </li>
                        </ul>
                        <ul class="list-inline">
                            <li>
                                <label># of Lines in Break</label>
                                <wj-input-number :value="options.lineBreak.newLineBreaks" :step="1" :min="1"
                                    :valueChanged="linesChanged">
                                </wj-input-number>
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
        <wj-financial-chart :initialized="initializeChart" :itemsSource="data" :options="options" bindingX="date"
            chartType="LineBreak" :tooltipContent="tooltip">
            <wj-financial-chart-series binding="high,low,open,close" :name="selectedSymbol.name || uppercase" :style="style"
                :altStyle="altStyle">
            </wj-financial-chart-series>
            <wj-flex-chart-legend position="None"></wj-flex-chart-legend>
        </wj-financial-chart>
    </div>
</template>

<script setup>
import { getData, getSymbols } from "./data";
import * as core from "@mescius/wijmo";
import { ref } from "vue";

const comboData = ref(getSymbols());
const selectedSymbol = ref(comboData.value[0]);
const data = ref(getData(selectedSymbol.value.symbol));
const options = ref({
    lineBreak: {
        newLineBreaks: 3,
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

function initializeChart(flex) {
    theChart.value = flex;
    ser.value = flex.series[0];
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

function selectedSymbolChanged(combo) {
    selectedSymbol.value = combo.selectedItem;
    setDataSource();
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

function linesChanged(input) {
    if (input.value < input.min || (input.max && input.value > input.max)) {
        return;
    }
    options.value.lineBreak.newLineBreaks = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function setDataSource() {
    var symbol = selectedSymbol.value.symbol;
    data.value = getData(symbol);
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