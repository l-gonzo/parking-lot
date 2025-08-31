<template>
    <div class="container-fluid">
        <div class="row container">
            <div class="col-xs-6">
                <div class="form-check">
                    <label for="showRanges" class="form-check-label">Show Ranges:</label>
                    <input id="showRanges" type="checkbox" class="form-check-input" v-model="showRanges">
                </div>

                <div class="form-group">
                    <label for="ranges">Ranges:</label>
                    <wj-combo-box id="ranges" :items-source="itemsSource" :selectedItem="defaultSelectedItem"
                        :selectedIndexChanged="createRanges">
                    </wj-combo-box>
                </div>
            </div>
            <div class="col-xs-6">
                <wj-radial-gauge :isReadOnly="false" :hasShadow="false" showText="All" :startAngle="-30"
                    :sweepAngle="240" :value="50" :showRanges="showRanges" :thumbSize="20" :min="0" :max="100"
                    :initialized="initGauge">
                    <wj-range wjProperty="pointer" :thickness="0.25" />
                </wj-radial-gauge>
            </div>
        </div>
    </div>
</template>

<script setup>
import "src/app.css";
import * as wijmo from "@mescius/wijmo";
import * as wjGauge from "@mescius/wijmo.gauge";
import { ref } from "vue";

const showRanges = ref(true);
const itemsSource = ref([0, 3, 4, 20, 50]);
const defaultSelectedItem = ref(3);
const initialized = ref(false);
const gauge = ref(null);

function initGauge(g) {
    gauge.value = g;
    createRanges();
}

function createRanges(s) {
    let g = gauge.value;
    if (g) {
        let cnt = s ? s.selectedItem : defaultSelectedItem.value;
        if (!isNaN(cnt)) {
            g.ranges.clear();
            let colorMin = new wijmo.Color("red"),
                colorMax = new wijmo.Color("green"),
                span = (g.max - g.min) / cnt;
            for (let i = 0; i < cnt; i++) {
                let rng = new wjGauge.Range(),
                    color = wijmo.Color.interpolate(colorMin, colorMax, cnt > 1 ? i / (cnt - 1) : 0);
                rng.min = g.min + i * span;
                rng.max = rng.min + span;
                rng.color = color.toString();
                g.ranges.push(rng);
            }
        }
    }
}
</script>

