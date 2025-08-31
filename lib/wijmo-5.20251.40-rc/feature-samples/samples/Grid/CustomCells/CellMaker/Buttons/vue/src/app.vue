<template>
    <div class="container-fluid">
        <wj-flex-grid selectionMode="MultiRange" :showMarquee="true" :itemsSource="data">

            <wj-flex-grid-column binding="id" header="ID" :isReadOnly="true" :width="80" />
            <wj-flex-grid-column binding="country" header="Country" :dataMap="countries" />

            <wj-flex-grid-column binding="country" header="Simple Button" :width="150"
                :cellTemplate="tplSimpleButton" />
            <wj-flex-grid-column binding="country" header="Custom Button" :width="150"
                :cellTemplate="tplCustomButton" />
        </wj-flex-grid>
    </div>
</template>

<script setup>
import { CellMaker } from "@mescius/wijmo.grid.cellmaker";
import { getData, getCountries } from "./data";
import { ref } from "vue";

const countries = ref(getCountries());
const data = ref(getData(1000));
const tplSimpleButton = ref(
    CellMaker.makeButton({
        click: (e, ctx) => alert("Clicked Button ** " + ctx.item.country + " **"),
    }),
);
const tplCustomButton = ref(
    CellMaker.makeButton({
        text: "<b>${item.country}</b> Button",
        click: (e, ctx) => alert("Clicked Button ** " + ctx.item.country + " **"),
    }),
);
</script>

<style>
.wj-flexgrid {
    max-height: 300px;
}

.wj-flexgrid .wj-cell {
    padding: 6px 10px;
}
</style>