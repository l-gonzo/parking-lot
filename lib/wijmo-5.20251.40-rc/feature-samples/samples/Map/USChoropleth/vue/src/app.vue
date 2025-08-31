<template>
  <div class="container-fluid">
    <wj-flex-map header="Average Temperature By State" :tooltipContent="tooltipContent" :initialized="initialized">
      <wj-geo-map-layer url="data/US.json" :itemsSourceChanged="zoomTo">
        <wj-color-scale :colors="colors" :binding="binding" :scale="scale" format='n0"°F"'></wj-color-scale>
      </wj-geo-map-layer>
      <wj-flex-chart-legend position="Left"></wj-flex-chart-legend>
    </wj-flex-map>
  </div>
</template>

<script setup>
import { Palettes } from "@mescius/wijmo.chart";
import { httpRequest } from "@mescius/wijmo";
import { ref } from "vue";

const colors = ref(Palettes.Diverging.RdYlBu);
const map = ref(null);
const dataMap = ref(new Map());

httpRequest("data/temp.json", {
	success: (xhr) => {
		JSON.parse(xhr.responseText).forEach((el) =>
			dataMap.value.set(el.State, parseFloat(el.AverageTemperature))
		);
	},
});

function initialized(mapref) {
    map.value = mapref;
}

function zoomTo() {
    map.value.zoomTo(map.value.layers[0].getGeoBBox());
}

function tooltipContent(f) {
    return f.name + " " + dataMap.value.get(f.name) + "°F";
}

function binding(o) {
    return dataMap.value.get(o.properties.name);
}

function scale(v) {
    return 1 - v;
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