<template>
    <div class="container-fluid">
        <div>
            <wj-menu :header="'Groups'" :value="1" :itemClicked="optionsChanged">
                <wj-menu-item :value="0">None</wj-menu-item>
                <wj-menu-item :value="1">Show</wj-menu-item>
                <wj-menu-item :value="2">ShowGrid</wj-menu-item>
            </wj-menu>
            <wj-menu :header="'Position'" :value="position" :itemClicked="positionChanged">
                <wj-menu-item :value="'Bottom'">Bottom</wj-menu-item>
                <wj-menu-item :value="'Top'">Top</wj-menu-item>
                <wj-menu-item :value="'Left'">Left</wj-menu-item>
                <wj-menu-item :value="'Right'">Right</wj-menu-item>
            </wj-menu>
        </div>
        <wj-flex-chart header="Sales By Product" bindingX="product" :itemsSource="view"
            v-bind:chartType="isBar ? 'Bar' : 'Column'">
            <wj-flex-chart-legend position="None">
            </wj-flex-chart-legend>
            <wj-flex-chart-series name="Sales" binding="sales">
            </wj-flex-chart-series>
            <wj-flex-chart-axis wjProperty="axisX" :groupsOptions="options" v-bind:labelAngle="isBar ? 0 : -90"
                v-bind:position="isBar ? 'Auto' : position" v-bind:majorGrid="isBar">
            </wj-flex-chart-axis>
            <wj-flex-chart-axis wjProperty="axisY" :groupsOptions="options" v-bind:position="isBar ? position : 'Auto'"
                v-bind:majorGrid="!isBar">
            </wj-flex-chart-axis>
        </wj-flex-chart>
    </div>
</template>

<script setup>
import { CollectionView, PropertyGroupDescription, SortDescription } from "@mescius/wijmo";
import { AxisGroupsDisplay } from "@mescius/wijmo.chart";
import { getData } from "./data";
import { ref } from "vue";

const view = ref(
    new CollectionView(getData(), {
        sortDescriptions: [new SortDescription("sales", false)],
        groupDescriptions: [new PropertyGroupDescription("category"), new PropertyGroupDescription("subCategory")],
    }),
);
const isBar = ref(false);
const position = ref("Bottom");
const options = ref({
    display: AxisGroupsDisplay.Show,
});

function optionsChanged(menu) {
    options.value = { display: menu.selectedValue };
}

function positionChanged(menu) {
    position.value = menu.selectedValue;
    isBar.value = position.value === "Left" || position.value === "Right";
}
</script>

<style>
.wj-flexchart .wj-axis-x .wj-label,
.wj-flexchart .wj-axis-y .wj-label {
    font-size: small;
}

.wj-control.wj-flexchart {
    height: 480px;
}

.wj-menu {
    margin: 4px 4px 4px 0;
}

body {
    margin-bottom: 24px;
}
</style>