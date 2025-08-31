<template>
    <div class="container-fluid">
        <div class="form-group">
            <wj-flex-chart tooltipContent="" :itemsSource="data" bindingX="country" chartType="LineSymbols"
                header="Header" footer="Footer" :palette="palette" :initialized="chartInitialized">
                <wj-flex-chart-data-label content="{value:n0}" position="Top" :offset="5"></wj-flex-chart-data-label>
                <wj-flex-chart-series binding="sales" name="Sales"></wj-flex-chart-series>
                <wj-flex-chart-series binding="expenses" name="Expenses"></wj-flex-chart-series>
            </wj-flex-chart>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { isArray, format, Rect, Tooltip } from "@mescius/wijmo";
import { ChartElement, Palettes } from "@mescius/wijmo.chart";
import { ref } from "vue";

const data = ref(getData());
const palette = ref(getRandomPalette());
const theChart = ref(null);

function chartInitialized(flex) {
    theChart.value = flex;
    // use tooltip to show hit-test information
    let tt = new Tooltip(),
        tip = "";
    //
    theChart.value.hostElement.addEventListener("mousemove", (e) => {
        // build tooltip text
        let ht = theChart.value.hitTest(e),
            elem = ht.chartElement,
            series = ht.series && [1, 2, 3].indexOf(elem) < 0 ? ht.series : null,
            index = ht.pointIndex != null && series ? ht.pointIndex : null,
            newTip = format("chartElement: <b>{elem}</b><br/>series: <b>{series}</b><br/>pointIndex: <b>{index}</b>", {
                elem: ChartElement[elem],
                series: series ? series.name : "none",
                index: index != null ? index : "none",
            });
        //
        // update tooltip
        if (newTip != tip) {
            tip = newTip;
            tt.show(e.target, tip, new Rect(e.clientX, e.clientY, 0, 0));
        }
    });
    //
    theChart.value.hostElement.addEventListener("mouseleave", (e) => {
        tt.hide();
        tip = "";
    });
}

function getRandomPalette() {
    let palettes = Object.keys(Palettes).filter((prop) => isArray(Palettes[prop]));
    let rand = Math.floor(Math.random() * palettes.length);
    //
    return Palettes[palettes[rand]];
}
</script>

<style>
.container .wj-flexchart {
    height: 300px;
}

.container .wj-data-label {
    font-size: 75%;
    opacity: .9;
}

.container label {
    width: 150px;
    text-align: right;
}

.container .wj-control {
    margin-bottom: 3px;
}

body {
    margin-bottom: 24pt;
}
</style>