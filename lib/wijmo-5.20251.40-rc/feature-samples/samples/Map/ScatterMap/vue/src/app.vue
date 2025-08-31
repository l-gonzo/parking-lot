<template>
  <div class="container-fluid">
    <wj-flex-map header="Airport Map" tooltipContent="&#9992; <b>{iata_code}</b><br>{name}"
      :initialized="initializeMap">
      <wj-geo-map-layer url="data/land.json" :style="{ fill: 'rgba(200,200,200,1)' }"></wj-geo-map-layer>
      <wj-scatter-map-layer url="data/airports.json" :style="{ fill: 'rgba(10,10,10,1)' }" binding="coordinates"
        :itemsSourceChanged="zoomTo"></wj-scatter-map-layer>
      <wj-geo-grid-layer></wj-geo-grid-layer>
    </wj-flex-map>
  </div>
</template>

<script setup>
import { ref } from "vue";

null;
const map = ref(null);

function initializeMap(mapref) {
    map.value = mapref;
}

function zoomTo() {
    map.value.zoomTo(map.value.layers[1].getGeoBBox());
}
</script>

<style>
body {
  margin-bottom: 24px;
}

.wj-flexmap {
  max-width: 600px;
}
</style>