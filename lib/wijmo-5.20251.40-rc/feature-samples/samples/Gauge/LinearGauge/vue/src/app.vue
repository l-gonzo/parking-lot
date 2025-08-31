<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-6">
                <div class="form-group">
                    <label for="value">value:</label>
                    <wj-input-number id="value" :min="0" :max="100" :step="5" :value="value"
                        :value-changed="onValueChanged" />
                </div>

                <div class="form-group">
                    <label for="direction">direction:</label>
                    <wj-combo-box id="direction" :itemsSource="directionSource" text="Right"
                        :selectedIndexChanged="setDirection" />
                </div>
            </div>
            <div class="col-xs-6">
                <div class="gauge-holder">
                    <wj-linear-gauge :isReadOnly="false" :min="0" :max="100" :step="5" :value="value"
                        :showRanges="false" :direction="direction" :value-changed="onValueChanged"
                        :initialized="initGauge">
                        <wj-range :min="0" :max="33" color="red" />
                        <wj-range :min="33" :max="66" color="yellow" />
                        <wj-range :min="66" :max="100" color="green" />
                    </wj-linear-gauge>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import "src/app.css";
import { ref } from "vue";

const value = ref(75);
const direction = ref(0);
const directionSource = ref(["Left", "Right", "Up", "Down"]);
const gauge = ref(null);

function initGauge(s) {
    gauge.value = s;
}

function onValueChanged(s, e) {
    value.value = s.value;
}

function setDirection(s, e) {
    if (gauge.value) {
        // update gauge direction
        gauge.value.direction = s.text;

        // update gauge style
        let style = gauge.value.hostElement.style;
        switch (s.text) {
            case "Left":
            case "Right":
                style.height = "2em";
                style.width = "100%";
                break;
            case "Up":
            case "Down":
                style.height = "100%";
                style.width = "2em";
                break;
        }
    }
}
</script>

