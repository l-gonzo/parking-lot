<template>
    <div class="container-fluid">
        <div>
            <wj-input-color :value="clrStart" :value-changed="startColorChanged"></wj-input-color>
            <wj-input-color :value="clrEnd" :value-changed="endColorChanged"></wj-input-color>
        </div>
        <table>
            <tbody>
                <tr>
                    <td v-for="(color, index) in gradient" v-bind:style="{ backgroundColor: color }" v-bind:key="index">
                        &nbsp;
                    </td>
                </tr>
            </tbody>
        </table>
        <div id="theColor"></div>
    </div>
</template>

<script setup>
import { Color, animate } from "@mescius/wijmo";
import { ref, onMounted } from "vue";

const clrStart = ref("red");
const clrEnd = ref("purple");
const gradient = ref([]);
const interval = ref(null);

onMounted(function () {
    interpolate();
});

function startColorChanged(s, e) {
    clrStart.value = s.value;
    interpolate();
}

function endColorChanged(s, e) {
    clrEnd.value = s.value;
    interpolate();
}

function interpolate() {
    var c1 = new wijmo.Color(clrStart.value),
        c2 = new wijmo.Color(clrEnd.value);

    // calculate new gradient
    gradient.value = [];
    for (let i = 0, cnt = 80; i < cnt; i++) {
        gradient.value.push(Color.interpolate(c1, c2, i / cnt));
    }

    // animate the color
    clearInterval(interval.value);
    let theColor = document.querySelector("#theColor");
    interval.value = animate((pct) => {
        theColor.style.background = Color.interpolate(c1, c2, pct).toString();
    }, 2000);
}
</script>

<style>
.container-fluid .wj-control {
    margin-bottom: 12px;
}

table {
    width: 100%;
}

#theColor {
    width: 150px;
    height: 150px;
    margin: 12px auto;
    border: 2px solid black;
    background-color: grey;
}
</style>