<template>
    <div class="container-fluid">
        <!-- Settings -->
        <div class="panel-group" id="settings">
            <div class="panel panel-default">
                <div id="settingsBody" class="panel-collapse collapse in">
                    <div class="panel-body">
                        <!-- General-->
                        <ul class="list-inline">
                            <li>
                                <wj-menu :header="'Type'" :value="selectedFib" :itemClicked="typeClick">
                                    <wj-menu-item :value="'arcs'">Arcs</wj-menu-item>
                                    <wj-menu-item :value="'fans'">Fans</wj-menu-item>
                                    <wj-menu-item :value="'retracements'">Retracements</wj-menu-item>
                                    <wj-menu-item :value="'timeZones'">Time Zones</wj-menu-item>
                                </wj-menu>
                            </li>
                        </ul>

                        <!-- Retracements -->
                        <ul class="list-inline" v-show="selectedFib === 'retracements'">
                            <li>
                                <wj-menu :header="'Uptrend'" :value="properties.retracements.uptrend"
                                    :itemClicked="uptrendChanged">
                                    <wj-menu-item :value="true">True</wj-menu-item>
                                    <wj-menu-item :value="false">False</wj-menu-item>
                                </wj-menu>
                            </li>

                            <li>
                                <wj-menu :header="'Label Position'" :value="properties.retracements.labelPosition"
                                    :itemClicked="rlpChanged">
                                    <wj-menu-item :value="'Left'">Left</wj-menu-item>
                                    <wj-menu-item :value="'Center'">Center</wj-menu-item>
                                    <wj-menu-item :value="'Right'">Right</wj-menu-item>
                                </wj-menu>
                            </li>
                        </ul>

                        <!-- Arcs -->
                        <ul class="list-inline" v-show="selectedFib === 'arcs'">
                            <wj-menu :header="'Label Position'" :value="properties.arcs.labelPosition"
                                :itemClicked="alpChanged">
                                <wj-menu-item :value="'None'">None</wj-menu-item>
                                <wj-menu-item :value="'Top'">Top</wj-menu-item>
                                <wj-menu-item :value="'Center'">Center</wj-menu-item>
                                <wj-menu-item :value="'Bottom'">Bottom</wj-menu-item>
                            </wj-menu>
                        </ul>
                        <ul class="list-inline" v-show="selectedFib === 'arcs'">
                            <li>
                                <label>Start X</label>
                                <wj-input-number :value="properties.arcs.start.x" :step="1" :valueChanged="asxChanged">
                                </wj-input-number>
                            </li>
                            <li>
                                <label>Start Y</label>
                                <wj-input-number :value="properties.arcs.start.y" :step="1" :valueChanged="asyChanged">
                                </wj-input-number>
                            </li>
                        </ul>
                        <ul class="list-inline" v-show="selectedFib === 'arcs'">
                            <li>
                                <label>End X</label>
                                <wj-input-number :value="properties.arcs.end.x" :step="1" :valueChanged="aexChanged">
                                </wj-input-number>
                            </li>
                            <li>
                                <label>End Y</label>
                                <wj-input-number :value="properties.arcs.end.y" :step="1" :valueChanged="aeyChanged">
                                </wj-input-number>
                            </li>
                        </ul>

                        <!-- Fans -->
                        <ul class="list-inline" v-show="selectedFib === 'fans'">
                            <wj-menu :header="'Label Position'" :value="properties.fans.labelPosition"
                                :itemClicked="flpChanged">
                                <wj-menu-item :value="'None'">None</wj-menu-item>
                                <wj-menu-item :value="'Top'">Top</wj-menu-item>
                                <wj-menu-item :value="'Center'">Center</wj-menu-item>
                                <wj-menu-item :value="'Bottom'">Bottom</wj-menu-item>
                            </wj-menu>
                        </ul>
                        <ul class="list-inline" v-show="selectedFib === 'fans'">
                            <li>
                                <label>Start X</label>
                                <wj-input-number :value="properties.fans.start.x" :step="1" :valueChanged="fsxChanged">
                                </wj-input-number>
                            </li>
                            <li>
                                <label>Start Y</label>
                                <wj-input-number :value="properties.fans.start.y" :step="1" :valueChanged="fsyChanged">
                                </wj-input-number>
                            </li>
                        </ul>
                        <ul class="list-inline" v-show="selectedFib === 'fans'">
                            <li>
                                <label>End X</label>
                                <wj-input-number :value="properties.fans.end.x" :step="1" :valueChanged="fexChanged">
                                </wj-input-number>
                            </li>
                            <li>
                                <label>End Y</label>
                                <wj-input-number :value="properties.fans.end.y" :step="1" :valueChanged="feyChanged">
                                </wj-input-number>
                            </li>
                        </ul>

                        <!-- Time Zones -->
                        <ul class="list-inline" v-show="selectedFib === 'timeZones'">
                            <wj-menu :header="'Label Position'" :value="properties.timeZones.labelPosition"
                                :itemClicked="tlpChanged">
                                <wj-menu-item :value="'None'">None</wj-menu-item>
                                <wj-menu-item :value="'Left'">Left</wj-menu-item>
                                <wj-menu-item :value="'Center'">Center</wj-menu-item>
                                <wj-menu-item :value="'Right'">Right</wj-menu-item>
                            </wj-menu>
                        </ul>
                        <ul class="list-inline" v-show="selectedFib === 'timeZones'">
                            <li>
                                <label>Start X</label>
                                <wj-input-number :value="properties.timeZones.start" :step="1"
                                    :valueChanged="tsxChanged">
                                </wj-input-number>
                            </li>
                            <li>
                                <label>End X</label>
                                <wj-input-number :value="properties.timeZones.end" :step="1" :valueChanged="texChanged">
                                </wj-input-number>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <wj-financial-chart :itemsSource="data" bindingX="date" :symbolSize="6" :tooltipContent="tooltip"
            chartType="Candlestick" :initialized="initializeChart">
            <wj-financial-chart-series binding="high,low,open,close" name="Box Inc">
            </wj-financial-chart-series>
            <wj-flex-chart-fibonacci binding="close" :symbolSize="1" name="Retracements"
                :style="{ fill: 'red', stroke: 'red', strokeWidth: 0.5, fontSize: 10 }"
                :labelPosition="properties.retracements.labelPosition" :uptrend="properties.retracements.uptrend"
                :visibility="selectedFib === 'retracements' ? 'Visible' : 'Hidden'">
            </wj-flex-chart-fibonacci>
            <wj-flex-chart-fibonacci-arcs binding="close" name="Arcs" :start="properties.arcs.start"
                :end="properties.arcs.end" :labelPosition="properties.arcs.labelPosition"
                :visibility="selectedFib === 'arcs' ? 'Visible' : 'Hidden'">
            </wj-flex-chart-fibonacci-arcs>
            <wj-flex-chart-fibonacci-fans binding="close" name="Fans" :start="properties.fans.start"
                :end="properties.fans.end" :labelPosition="properties.fans.labelPosition"
                :visibility="selectedFib === 'fans' ? 'Visible' : 'Hidden'">
            </wj-flex-chart-fibonacci-fans>
            <wj-flex-chart-fibonacci-time-zones binding="close" name="TimeZones" :startX="properties.timeZones.start"
                :endX="properties.timeZones.end" :labelPosition="properties.timeZones.labelPosition"
                :visibility="selectedFib === 'timeZones' ? 'Visible' : 'Hidden'">
            </wj-flex-chart-fibonacci-time-zones>
        </wj-financial-chart>
    </div>
</template>

<script setup>
import { getData } from "./data";
import * as wjChart from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const selectedFib = ref("retracements");
const uptrend = ref(true);
const properties = ref({
    retracements: {
        labelPosition: "Left",
        uptrend: true,
    },
    arcs: {
        labelPosition: "Top",
        start: new wjChart.DataPoint(46, 19.75),
        end: new wjChart.DataPoint(54, 17.1),
    },
    fans: {
        labelPosition: "Top",
        start: new wjChart.DataPoint(10, 18.12),
        end: new wjChart.DataPoint(32, 20.53),
    },
    timeZones: {
        labelPosition: "Right",
        start: 0,
        end: 3,
    },
});
const theChart = ref(null);

function initializeChart(flex) {
    theChart.value = flex;
}

function typeClick(menu) {
    if (menu.selectedItem != null) {
        selectedFib.value = menu.selectedItem.value;
    }
}

function uptrendChanged(menu) {
    if (menu.selectedItem != null) {
        properties.value.retracements.uptrend = menu.selectedItem.value;
        uptrend.value = menu.selectedItem.value;
    }
}

function rlpChanged(menu) {
    if (menu.selectedValue != null) {
        properties.value.retracements.labelPosition = menu.selectedValue;
    }
}

function alpChanged(menu) {
    if (menu.selectedValue != null) {
        properties.value.arcs.labelPosition = menu.selectedValue;
    }
}

function asxChanged(input) {
    properties.value.arcs.start.x = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function asyChanged(input) {
    properties.value.arcs.start.y = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function aexChanged(input) {
    properties.value.arcs.end.x = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function aeyChanged(input) {
    properties.value.arcs.end.y = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function flpChanged(menu) {
    if (menu.selectedValue != null) {
        properties.value.fans.labelPosition = menu.selectedValue;
    }
}

function fsxChanged(input) {
    properties.value.fans.start.x = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function fsyChanged(input) {
    properties.value.fans.start.y = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function fexChanged(input) {
    properties.value.fans.end.x = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function feyChanged(input) {
    properties.value.fans.end.y = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function tlpChanged(menu) {
    if (menu.selectedValue != null) {
        properties.value.timeZones.labelPosition = menu.selectedValue;
    }
}

function tsxChanged(input) {
    properties.value.timeZones.start = input.value;
    if (theChart.value) {
        theChart.value.invalidate();
    }
}

function texChanged(input) {
    properties.value.timeZones.end = input.value;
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

#iChart {
    height: 200px;
}
</style>