<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-6">
                <div class="form-group">
                    <label for="color">Color:</label>
                    <wj-input-color id="color" :value="theGauge.thumb.color"
                        :valueChanged="onInputValueChanged"></wj-input-color>
                </div>
                <div class="form-group">
                    <label for="thumbSize">Thumb Size:</label>
                    <wj-input-number id="thumbSize" :min=0 :max=50 :step=5 format="n0" :value="theGauge.thumb.thumbSize"
                        :valueChanged="onInputValueChanged">
                    </wj-input-number>
                </div>
            </div>
            <div class="col-xs-6">
                <wj-radial-gauge :isReadOnly=false :hasShadow=false showText="All" :startAngle=-30 :sweepAngle=240
                    :value=50 :thumbSize="theGauge.thumb.thumbSize">
                    <wj-range wjProperty="pointer" :thickness=0.15 :color="theGauge.thumb.color"></wj-range>
                </wj-radial-gauge>
            </div>
        </div>
    </div>
</template>

<script setup>
import "src/app.css";
import { ref } from "vue";

const theGauge = ref({
    thumb: {
        color: "#0085c7",
        thumbSize: 20,
    },
});

function onInputValueChanged(s, e) {
    theGauge.value.thumb[s.hostElement.id] = s.value;
}
</script>

