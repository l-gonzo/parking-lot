<template>
    <div class="container-fluid">
        <wj-flex-chart bindingX="htmlCountry" :itemsSource="data" :palette="palette"
		header = 'Country <b>GDP</b>' :headerStyle = "headerStyle" :footerStyle = "footerStyle"
                footer = 'Data Source: <a href="https://en.wikipedia.org/wiki/List_of_IMF_ranked_countries_by_GDP">Wikipedia</a>'
                tooltipContent = '{country} {seriesName} <br> {value}'
		:options="options" >
           <wj-flex-chart-series binding="2014" name='<span style="font-weight:bold;color:#66c2a4">2014</span>'></wj-flex-chart-series>
           <wj-flex-chart-series binding="2015" name='<span style="font-weight:bold;color:#238b45">2015</span>'></wj-flex-chart-series>
           <wj-flex-chart-series binding="2016" name='<span style="font-weight:bold;color:#00441b">2016</span>'></wj-flex-chart-series>
        </wj-flex-chart>    
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const headerStyle = ref({ halign: "left" });
const footerStyle = ref({ halign: "left" });
const options = ref({ htmlText: true });
const palette = ref(["rgba(102, 194, 164, 0.9)", "rgba(35, 139, 69, 0.9)", "rgba(0, 68, 27, 0.9)"]);
</script>

<style>
    body {
        margin-bottom: 24px;
    }
    span.wj-axis-x.wj-label {
        display: inline-block;
        width: 32px;
        height: 32px;
    }

    span.wj-title {
        background: transparent;
    }

</style>