<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-6">
                <div class="form-group">
                    <label for="showText">Show Text:</label>
                    <wj-combo-box id="showText" :itemsSource="theGauge.textSource" :text="theGauge.showText"
                        :selectedIndexChanged="onInputValueChanged">
                    </wj-combo-box>
                </div>

                <div class="form-group">
                    <label for="format">Format:</label>
                    <wj-combo-box id="format" :itemsSource="theGauge.formatSource" :text="theGauge.format"
                        :selectedIndexChanged="onInputValueChanged">
                    </wj-combo-box>
                </div>
                <div class="form-check">
                    <label for="customText" class="form-check-label">Custom Text:</label>
                    <input id="customText" type="checkbox" class="form-check-input" v-model="theGauge.customText"
                        @change="onCustomTextChanged">
                </div>
            </div>
            <div class="col-xs-6">
                <wj-radial-gauge :isReadOnly=false :hasShadow=false :showText="theGauge.showText" :startAngle=-30
                    :getText="theGauge.getText" :sweepAngle=240 :value=80 :showRanges=false :format="theGauge.format">
                    <wj-range :min=0 :max=25 color="red"></wj-range>
                    <wj-range :min=25 :max=50 color="orange"></wj-range>
                    <wj-range :min=50 :max=100 color="green"></wj-range>
                </wj-radial-gauge>
            </div>
        </div>
    </div>
</template>

<script setup>
import "src/app.css";
import { ref } from "vue";

const theGauge = ref({
    textSource: ["None", "Value", "MinMax", "All"],
    formatSource: ["n0", "n2", "c0", "c2"],
    customText: false,
    showText: "All",
    format: "n0",
    getText: null,
});

function onInputValueChanged(s, e) {
    theGauge.value[s.hostElement.id] = s.text;
}

function onCustomTextChanged(s, e) {
    theGauge.value.getText = s.target.checked ? getTextCallback : null;
}

function getTextCallback(gauge, part, value, text) {
    switch (part) {
        case "value":
            if (value <= 10) return "Empty!";
            if (value <= 25) return "Low...";
            if (value <= 95) return "Good";
            return "Full";
        case "min":
            return "empty";
        case "max":
            return "full";
    }
    return text;
}
</script>
