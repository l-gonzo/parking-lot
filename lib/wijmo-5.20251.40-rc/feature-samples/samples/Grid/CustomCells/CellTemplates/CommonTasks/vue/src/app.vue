<template>
    <main class="container-fluid">
        <p>
            This sample shows how to use the <b>wj-flex-grid-cell-template</b> child component
            (part of our Vue interop) as well as the <b>cellTemplate</b> property.
        </p>

        <wj-flex-grid showSelectedHeaders="All" selectionMode="MultiRange" headersVisibility="Column"
            :showMarquee="true" :autoGenerateColumns="false" :itemsSource="data">

            <wj-flex-grid-column binding="id" header="ID" :isReadOnly="true" width=".5*" />
            <wj-flex-grid-column binding="date" header="Date" width="*" />
            <wj-flex-grid-column binding="product" header="Product" :dataMap="products" width="*" />

            <!-- Country column with <wj-flex-grid-cell-template> -->
            <wj-flex-grid-column binding="country" header="Country" :dataMap="countryMap" width="*">
                <wj-flex-grid-cell-template cellType="Cell" v-slot="cell">
                    <span :class="'flag-icon flag-icon-' + cell.col.dataMap.getDataItem(cell.item.country).flag"></span>
                    {{ cell.col.dataMap.getDisplayValue(cell.item.country) }}
                </wj-flex-grid-cell-template>
            </wj-flex-grid-column>

            <!-- Color column with <wj-flex-grid-cell-template> -->
            <wj-flex-grid-column binding="color" header="Color" :dataMap="colors" width="*">
                <wj-flex-grid-cell-template cellType="Cell" v-slot="cell">
                    <span class="color-tile" :style="{ background: cell.item.color }"></span>
                    {{ cell.item.color }}
                </wj-flex-grid-cell-template>
            </wj-flex-grid-column>

            <!-- same with cellTemplate property -->
            
            <wj-flex-grid-column binding="color" header="Color *" :dataMap="colors" width="*"
                cellTemplate="<span class='color-tile' style='background:${value}'></span> ${text}" />

            <wj-flex-grid-column binding="value" header="Value" format="c0" width="*" />

            <!-- Color column with <wj-flex-grid-cell-template> -->
            <wj-flex-grid-column binding="change" header="Change" format="p0" align="center" width="*">
                <wj-flex-grid-cell-template cellType="Cell" v-slot="cell">
                    <span :class="cell.item.change > 0 ? 'change-up' : 'change-down'">
                        {{ format(cell.item.change, cell.col.format) }}
                    </span>
                </wj-flex-grid-cell-template>
            </wj-flex-grid-column>
        </wj-flex-grid>
        <p>
            <b>*</b>: Columns created with the <b>cellTemplate</b> property.
        </p>
    </main>
</template>

<script setup>
import "https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.1.0/css/flag-icon.css";
import { Globalize } from "@mescius/wijmo";
import * as DataService from "./data";
import { ref } from "vue";

const data = ref(DataService.getData(20));
const products = ref(DataService.getProducts());
const colors = ref(DataService.getColors());
const countryMap = ref(DataService.getCountryMap());

function format(val, fmt) {
    return Globalize.format(val, fmt);
}
</script>

<style>
.wj-flexgrid {
    max-height: 400px;
}

.wj-flexgrid .wj-cell {
    padding: 6px 12px;
}

.wj-flexgrid .wj-cell:not(.wj-header) {
    border-right: none;
}

.color-tile {
    display: inline-block;
    position: relative;
    width: 1.33333333em;
    height: 1em;
    vertical-align: middle;
    border: 1px solid grey;
}

.change-up {
    color: darkgreen;
}

.change-up:before {
    content: '\25b2\00a0';
}

.change-down {
    color: darkred;
}

.change-down:before {
    content: '\25bc\00a0';
}
</style>