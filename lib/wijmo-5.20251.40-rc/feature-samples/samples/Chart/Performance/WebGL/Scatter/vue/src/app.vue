<template>
	<div class="container-fluid">
		<div class="row">
			<div class="col-sm-12">
				<wj-menu header="NumPoints" :value="numberOfPoints" :itemClicked="numPointsChanged">
					<wj-menu-item :value="1000">1K</wj-menu-item>
					<wj-menu-item :value="10000">10K</wj-menu-item>
					<wj-menu-item :value="100000">100K</wj-menu-item>
					<wj-menu-item v-if="notIE" :value="200000">200K</wj-menu-item>
					<wj-menu-item v-if="notIE" :value="500000">500K</wj-menu-item>
				</wj-menu>

				<wj-menu header="NumSeries" :value="numberOfSeries" :itemClicked="numSeriesChanged">
					<wj-menu-item :value="1">1</wj-menu-item>
					<wj-menu-item :value="2">2</wj-menu-item>
					<wj-menu-item :value="4">4</wj-menu-item>
					<wj-menu-item :value="8">8</wj-menu-item>
				</wj-menu>

				<wj-menu header="Symbol" :value="seriesSymbol" :itemClicked="symbolChanged">
					<wj-menu-item :value="'Dot'">Dot</wj-menu-item>
					<wj-menu-item :value="'Box'">Box</wj-menu-item>
				</wj-menu>

				<wj-menu header="Size" :value="symbolSize" :itemClicked="sizeChanged">
					<wj-menu-item :value="3">3</wj-menu-item>
					<wj-menu-item :value="5">5</wj-menu-item>
					<wj-menu-item :value="10">10</wj-menu-item>
					<wj-menu-item :value="20">20</wj-menu-item>
					<wj-menu-item :value="50">50</wj-menu-item>
				</wj-menu>

				<label>
					Use WebGL
					<input id="webgl" type="checkbox" v-model="useWebGL" />
				</label>
			</div>
		</div>

		<div class="row">
			<div class="col-sm-12">
				<wj-flex-chart :initialized="initialize" :renderEngine="renderEngine" chartType="Scatter" bindingX="x"
					binding="y" :symbolSize="symbolSize">
					<wj-flex-chart-axis wjProperty="axisX" :min="-2" :max="2" />
					<wj-flex-chart-axis wjProperty="axisY" :min="-2" :max="2" :axisLine="true" :majorGrid="false" />
					<wj-flex-chart-gestures interactiveAxes="XY" mouseAction="Zoom" :initialized="gesturesInitialized"
						:scaleY="1" :posY="0.5" :scaleX="1" :posX="0.5" />
				</wj-flex-chart>
			</div>
		</div>

		<div class="row">
			<div class="col-sm-12">
				<button id="btnNew" @click="refreshData">Refresh Data</button>
				<button id="btnReset" @click="resetZoom">Reset Zoom</button>
			</div>
		</div>
	</div>
</template>

<script setup>
import { isIE } from "@mescius/wijmo";
import * as wjChart from "@mescius/wijmo.chart";
import { WebGLRenderEngine } from "@mescius/wijmo.chart.webgl";
import { getData } from "./data";
import { ref, onMounted, computed } from "vue";

const numberOfPoints = ref(isIE() ? 10000 : 100000);
const numberOfSeries = ref(1);
const seriesSymbol = ref("Dot");
const symbolSize = ref(3);
const useWebGL = ref(true);
const webglEng = new WebGLRenderEngine();
const svgEng = new wjChart.SvgRenderEngine();
const theChart = ref(null);
const gestures = ref(null);
const notIE = !isIE();

const renderEngine = computed(() => useWebGL.value ? webglEng : svgEng);

onMounted(function () {
	refreshData();
});

function initialize(chartref) {
	theChart.value = chartref;
}

function numPointsChanged(s) {
	numberOfPoints.value = s.selectedValue;
	refreshData();
}

function numSeriesChanged(s) {
	numberOfSeries.value = s.selectedValue;
	refreshData();
}

function symbolChanged(s) {
	seriesSymbol.value = s.selectedValue;
	let chart = theChart.value;
	chart.beginUpdate();
	chart.series.forEach((s) => (s.symbolMarker = seriesSymbol.value));
	chart.endUpdate();
}

function sizeChanged(s) {
	symbolSize.value = s.selectedValue;
	let chart = theChart.value;
	chart.beginUpdate();
	chart.series.forEach((s) => (s.symbolSize = symbolSize.value));
	chart.endUpdate();
}

function refreshData() {
	const data = [];
	const nser = numberOfSeries.value;
	const npts = numberOfPoints.value;
	const chart = theChart.value;

	chart.beginUpdate();
	chart.series.clear();
	for (let i = 0; i < nser; i++) {
		chart.series.push(
			new wjChart.Series({
				itemsSource: getData(Math.random() - 0.5, Math.random() - 0.5, npts / nser, 0.5 * (1 - i / nser)),
				name: "ser " + (i + 1),
				symbolStyle: { strokeWidth: 0 },
				symbolMarker: seriesSymbol.value,
				symbolSize: symbolSize.value,
			}),
		);
	}
	chart.endUpdate();
}

function gesturesInitialized(s) {
	gestures.value = s;
}

function resetZoom() {
	gestures.value.reset();
}
</script>

<style>
.wj-flexchart {
	width: 600px;
	height: 500px !important;
	margin: 0;
}
</style>