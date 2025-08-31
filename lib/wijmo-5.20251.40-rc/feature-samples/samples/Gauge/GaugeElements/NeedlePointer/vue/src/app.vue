<template>
    <div class="container-fluid app">
        <p>
            Select one of the built-in needle shapes using the <b>needleShape</b> property:
        </p>
        <div class="row">
            <div class="col-xs-4">
                <label for="needle-shape">needleShape</label>
                <wj-combo-box :itemsSource=needleShapes :text=needleShape :textChanged="needleShapeChanged" />
                <br />
                <label for="needle-length">needleLength</label>
                <wj-combo-box :itemsSource=needleLengths :text=needleLength :textChanged="needleLengthChanged" />
                <br />
                <br />
                <label for="start">startAngle</label>
                <wj-combo-box :itemsSource=startAngles :selectedItem=startAngle :textChanged="startAngleChanged" />
                <br />
                <label for="sweep">sweepAngle</label>
                <wj-combo-box :itemsSource=sweepAngles :selectedItem=sweepAngle :textChanged="sweepAngleChanged" />
                <br />
                <label for="spacing">tickSpacing</label>
                <wj-combo-box :itemsSource=tickSpacings :selectedItem=tickSpacing :textChanged="tickSpacingChanged" />
            </div>
            <div class="col-xs-4">
                <wj-radial-gauge :min=0 :max=500 :value=100
                    :showText="needleShape == 'Outer' || needleShape == 'None' ? 'Value' : 'None'"
                    :startAngle=startAngle :sweepAngle=sweepAngle :tickSpacing=tickSpacing :needleShape=needleShape
                    :needleLength=needleLength :showTicks=true :showTickText=true :thickness=.2 :isReadOnly=false />
            </div>
        </div>

        <p>
            Or create custom needle shapes with the <b>createNeedleElement</b> method:
        </p>
        <div class="row">
            <div class="col-xs-4">
                <wj-radial-gauge :thickness=.2 showText="None" :min=0 :max=500 :value=100 :startAngle=-45
                    :sweepAngle=270 :showTicks=true :showTickText=true :tickSpacing=50 :isReadOnly=false
                    needleLength="Inner"
                    :needleElement="createNeedleElement([{ x: -35, y: 0 }, { x: -35, y: 35 }, { x: -30, y: 35 }, { x: -20, y: 5 }, { x: 60, y: 5 }, { x: 100, y: 0 }], 15)" />
            </div>
            <div class="col-xs-4">
                <wj-radial-gauge :thickness=.2 showText="None" :min=0 :max=500 :value=100 :startAngle=-45
                    :sweepAngle=270 :showTicks=true :showTickText=true :tickSpacing=50 :isReadOnly=false
                    needleLength="Inner"
                    :needleElement="createNeedleElement([{ x: -10, y: 0 }, { x: -10, y: 12 }, { x: 0, y: 20 }, { x: 35, y: 20 }, { x: 50, y: 12 }, { x: 10, y: 12 }, { x: 10, y: 5 }, { x: 80, y: 5 }, { x: 100, y: 0 }])" />
            </div>
            <div class="col-xs-4">
                <wj-radial-gauge :thickness=.2 showText="Value" :min=0 :max=500 :value=100 :startAngle=-45
                    :sweepAngle=270 :showTicks=true :showTickText=true :tickSpacing=50 :isReadOnly=false
                    needleLength="Inner" :needleElement="createNeedleElement([{ x: 40, y: 15 }, { x: 90, y: 0 }])" />
            </div>
        </div>
    </div>
</template>

<script setup>
import "src/app.css";
import { RadialGauge } from "@mescius/wijmo.gauge";
import { ref } from "vue";

const startAngles = ref([-90, -45, 0, 45, 90]);
const startAngle = ref(-45);
const sweepAngles = ref([-360, -270, -180, -90, 90, 180, 270, 360]);
const sweepAngle = ref(270);
const tickSpacings = ref([20, 50, 100, 200, 250]);
const tickSpacing = ref(50);
const needleShapes = ref("None,Triangle,Diamond,Hexagon,Rectangle,Arrow,WideArrow,Pointer,WidePointer,Outer".split(","));
const needleShape = ref("Pointer");
const needleLengths = ref("Outer,Middle,Inner".split(","));
const needleLength = ref("Middle");

function needleShapeChanged(s, e) {
    needleShape.value = s.selectedValue;
}

function needleLengthChanged(s, e) {
    needleLength.value = s.selectedValue;
}

function startAngleChanged(s, e) {
    startAngle.value = s.selectedValue;
}

function sweepAngleChanged(s, e) {
    sweepAngle.value = s.selectedValue;
}

function tickSpacingChanged(s, e) {
    tickSpacing.value = s.selectedValue;
}

function createNeedleElement(arr, innerRadius, outerRadius) {
    return RadialGauge.createNeedleElement(arr, innerRadius, outerRadius);
}
</script>