<template>
    <div class="container-fluid">
        <wj-flex-grid selectionMode="MultiRange" :showMarquee="true" :itemsSource="data">

            <wj-flex-grid-column binding="id" header="ID" :isReadOnly="true" :width="80" />
            <wj-flex-grid-column binding="country" header="Country" :dataMap="countries" />

            <wj-flex-grid-column binding="country" header="Simple Link" :width="150" :cellTemplate="tplSimpleLink" />
            <wj-flex-grid-column binding="country" header="Real Link" :width="150" :cellTemplate="tplRealLink" />
        </wj-flex-grid>
    </div>
</template>

<script setup>
import { CellMaker } from "@mescius/wijmo.grid.cellmaker";
import { getData, getCountries } from "./data";
import { ref } from "vue";

const countries = ref(getCountries());
const data = ref(getData(1000));
const tplSimpleLink = ref(
    CellMaker.makeLink({
        click: (e, ctx) => alert("Clicked Link ** " + ctx.item.country + " **"),
    }),
);
const tplRealLink = ref(
    CellMaker.makeLink({
        text: "Visit <b>${item.country}</b>",
        href: "${item.url} ${item.country}",
        attributes: {
            target: "_blank",
            rel: "noopener noreferrer",
            tabIndex: -1,
        },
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