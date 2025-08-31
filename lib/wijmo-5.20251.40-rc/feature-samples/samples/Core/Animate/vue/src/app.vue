<template>
    <div class="container-fluid">
        <button class="btn btn-default" @click="animate">
            Flip the Grid
        </button>

        <wj-flex-grid ref="flexGrid" :itemsSource="data" :initialized='initialized'>
        </wj-flex-grid>
    </div>
</template>

<script setup>
import * as grid from "@mescius/wijmo.grid";
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const control = ref(null);

function animate() {
    wijmo.animate((pct) => {
        //
        // calculate transform for given percent (zero to one)
        let xform = "";
        if (pct < 1) {
            if (pct > 0.5) pct = pct - 1;
            xform = "rotateY( " + pct * 180 + "deg)";
        }
        //
        // apply the transform to the grid element
        control.value.hostElement.style.transform = xform;
    }, 2000); // animate for two seconds
}

function initialized(controlref) {
    control.value = controlref;
}
</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 250px;
    margin-bottom: 2in;
}

.container-fluid {
    perspective: 1000px;
}
</style>