<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-6">
                <div class="form-group">
                    <label for="color">Color:</label>
                    <wj-input-color id="color" :value="theGauge.pointer.color"
                        :value-changed="onInputValueChanged"></wj-input-color>
                </div>
                <div class="form-group">
                    <label for="thickness">Thickness:</label>
                    <wj-input-number id="thickness" :min=0 :max=1 :step=0.1 format="n2"
                        :value="theGauge.pointer.thickness" :value-changed="onInputValueChanged"></wj-input-number>
                </div>
            </div>
            <div class="col-xs-6">
                <wj-radial-gauge :isReadOnly=false :hasShadow=false showText="All" :startAngle=-30 :sweepAngle=240
                    :value=50>
                    <wj-range wjProperty="pointer" :color="theGauge.pointer.color"
                        :thickness="theGauge.pointer.thickness"></wj-range>
                </wj-radial-gauge>
            </div>
        </div>
    </div>
</template>

<script setup>
import "src/app.css";
import { ref } from "vue";

const theGauge = ref({
    pointer: {
        color: "#000000",
        thickness: 1,
    },
});

function onInputValueChanged(s, e) {
    theGauge.value.pointer[s.hostElement.id] = s.value;
}
</script>

