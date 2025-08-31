<template>
    <div class="container-fluid">
        <wj-flex-grid selectionMode="MultiRange" :showMarquee="true" :itemsSource="data">

            <wj-flex-grid-column binding="id" header="ID" :isReadOnly="true" :width="80" />
            <wj-flex-grid-column binding="country" header="Country" :dataMap="countries" />

            <wj-flex-grid-column binding="history" header="Sparklines: Line" :width="175"
                :cellTemplate="tplSparkLine" />
            <wj-flex-grid-column binding="history" header="Sparklines: Column" :width="175"
                :cellTemplate="tplSparkColumn" />
            <wj-flex-grid-column binding="history" header="Sparklines: WinLoss" :width="175"
                :cellTemplate="tplSparkWinLoss" />

        </wj-flex-grid>
    </div>
</template>

<script setup>
import { CellMaker, SparklineType, SparklineMarkers } from "@mescius/wijmo.grid.cellmaker";
import { getData, getCountries } from "./data";
import { ref } from "vue";

const countries = ref(getCountries());
const data = ref(getData(1000));
const tplSparkLine = ref(
    CellMaker.makeSparkline({
        markers: SparklineMarkers.High | SparklineMarkers.Low,
        label: "${item.country} sales history line chart",
    }),
);
const tplSparkColumn = ref(
    CellMaker.makeSparkline({
        type: SparklineType.Column,
        markers: SparklineMarkers.High | SparklineMarkers.Low,
        label: "${item.country} sales history column chart",
    }),
);
const tplSparkWinLoss = ref(
    CellMaker.makeSparkline({
        type: SparklineType.WinLoss,
        markers: SparklineMarkers.Negative,
        label: "${item.country} sales history win/loss chart",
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