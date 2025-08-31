<template>
    <div class="container-fluid">
        <div class="form-check">
            <label for="stackRanges" class="form-check-label">stackRanges:</label>
            <input id="stackRanges" type="checkbox" class="form-check-input" v-model="stackRanges">
        </div>

        <div class="gauges">
            <wj-radial-gauge :value="theRadialGauge.value" :stackRanges="stackRanges">
                <wj-range :max="radialRange.max" :color="radialRange.color" v-for="radialRange in theRadialGauge.ranges"
                    :key="radialRange.max"></wj-range>
            </wj-radial-gauge>

            <wj-linear-gauge :value="theLinearGauge.value" :stackRanges="stackRanges">
                <wj-range :max="linearRange.max" :color="linearRange.color" v-for="linearRange in theLinearGauge.ranges"
                    :key="linearRange.max"></wj-range>
            </wj-linear-gauge>

            <wj-linear-gauge class="vertical" :value="theVerticalGauge.value" :stackRanges="stackRanges" direction="Up">
                <wj-range :max="verticalRange.max" :color="verticalRange.color"
                    v-for="verticalRange in theVerticalGauge.ranges" :key="verticalRange.max"></wj-range>
            </wj-linear-gauge>
        </div>
    </div>
</template>

<script setup>
import "src/app.css";
import { ref, onMounted } from "vue";

let ranges = [
    { max: 25, color: "red" },
    { max: 50, color: "purple" },
    { max: 75, color: "orange" },
];

const stackRanges = ref(true);
const theRadialGauge = ref({
    value: 0,
    ranges: ranges,
});
const theLinearGauge = ref({
    value: 0,
    ranges: ranges,
});
const theVerticalGauge = ref({
    value: 0,
    ranges: ranges,
});

onMounted(function () {
    setDynamic();
});

function setDynamic() {
    setInterval(function () {
        let i = Math.floor(Math.random() * theRadialGauge.value.ranges.length),
            value = theRadialGauge.value.ranges[i].max + (4 * Math.random() - 2);
        //
        value = Math.min(100, Math.max(0, value));
        theRadialGauge.value.ranges[i].max = value;
        theLinearGauge.value.ranges[i].max = value;
        theVerticalGauge.value.ranges[i].max = value;
        //
        theRadialGauge.value.value = value;
        theLinearGauge.value.value = value;
        theVerticalGauge.value.value = value;
    }, 100);
}
</script>

