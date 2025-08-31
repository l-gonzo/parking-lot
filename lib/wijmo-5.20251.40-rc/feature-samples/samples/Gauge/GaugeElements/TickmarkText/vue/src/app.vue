<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-6">
                <wj-radial-gauge :min="0" :max="500" :value="100" :start-angle="startAngle" :sweep-angle="sweepAngle"
                    :show-ticks="true" :show-tick-text="true" :tick-spacing="tickSpacing" :showText="'Value'"
                    :isReadOnly="false">
                </wj-radial-gauge>
            </div>
            <div class="col-xs-6">
                <label>
                    startAngle
                    <wj-combo-box :itemsSource="startAngles" :selectedValue="startAngle"
                        :selectedIndexChanged="startAngleChanged">
                    </wj-combo-box>
                </label>
                <label>
                    sweepAngle
                    <wj-combo-box :itemsSource="sweepAngles" :selectedValue="sweepAngle"
                        :selectedIndexChanged="sweepAngleChanged">
                    </wj-combo-box>
                </label>
                <label>
                    tickSpacing
                    <wj-combo-box :itemsSource="tickSpacings" :selectedValue="tickSpacing"
                        :selectedIndexChanged="tickSpacingChanged">
                    </wj-combo-box>
                </label>
            </div>
        </div>
        <div class="row">
            <div class="col-xs-6" :class="{ vertical: isVertical }">
                <wj-linear-gauge :min="0" :max="500" :value="100" :showTicks="true" :show-tick-text="true"
                    :direction="direction" :tickSpacing="tickSpacing" :isReadOnly="false">
                </wj-linear-gauge>
            </div>
            <div class="col-xs-6">
                <label>
                    direction
                    <wj-combo-box :itemsSource="directions" :selectedItem="direction"
                        :selectedIndexChanged="directionChanged">
                    </wj-combo-box>
                </label>
            </div>
        </div>
    </div>
</template>

<script setup>
import "src/app.css";
import { GaugeDirection } from "@mescius/wijmo.gauge";
import { Globalize, Point, addClass, toggleClass, clamp } from "@mescius/wijmo";
import { ref } from "vue";

const startAngles = ref([-90, -45, 0, 45, 90]);
const sweepAngles = ref([-360, -270, -180, -90, 90, 180, 270, 360]);
const tickSpacings = ref([25, 50, 100, 200, 250]);
const directions = ref(["Left", "Right", "Up", "Down"]);
const direction = ref("Right");
const isVertical = ref(false);
const startAngle = ref(startAngles.value[1]);
const sweepAngle = ref(sweepAngles.value[6]);
const tickSpacing = ref(tickSpacings.value[1]);

function startAngleChanged(s, e) {
    startAngle.value = s.selectedItem;
}

function sweepAngleChanged(s, e) {
    sweepAngle.value = s.selectedItem;
}

function tickSpacingChanged(s, e) {
    tickSpacing.value = s.selectedItem;
}

function directionChanged(s, e) {
    direction.value = GaugeDirection[s.selectedItem];
    isVertical.value = GaugeDirection[direction.value].match(/Up|Down/) != null;
}
</script>
