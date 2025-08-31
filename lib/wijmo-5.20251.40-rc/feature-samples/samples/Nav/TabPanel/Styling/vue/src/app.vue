<template>
    <div class="container-fluid">
        <wj-tab-panel ref="tabPanel" :isAnimated="isAnimated">
            <wj-tab>
                <a>Africa</a>
                <div>
                    <ul>
                        <li>Algeria</li>
                        <li>Angola</li>
                        <li>Benin</li>
                        <li>Botswana</li>
                    </ul>
                </div>
            </wj-tab>
            <wj-tab>
                <a>
                    America
                </a>
                <div>
                    <ul>
                        <li>Canada</li>
                        <li>Chile</li>
                        <li>Mexico</li>
                        <li>United States</li>
                    </ul>
                </div>
            </wj-tab>
            <wj-tab>
                <a>Asia</a>
                <div>
                    <ul>
                        <li>China</li>
                        <li>Korea</li>
                        <li>India</li>
                        <li>Japan</li>
                    </ul>
                </div>
            </wj-tab>
            <wj-tab>
                <a>Europe</a>
                <div>
                    <ul>
                        <li>Austria</li>
                        <li>England</li>
                        <li>France</li>
                        <li>Germany</li>
                        <li>Netherlands</li>
                        <li>Switzerland</li>
                    </ul>
                </div>
            </wj-tab>
            <wj-tab>
                <a>Oceania</a>
                <div>
                    <ul>
                        <li>Australia</li>
                        <li>Fiji</li>
                        <li>New Zealand</li>
                        <li>Samoa</li>
                    </ul>
                </div>
            </wj-tab>
        </wj-tab-panel>
        <h4>
            Options
        </h4>
        <div>
            <label for="tabPosition">Tab Position</label>
            <wj-combo-box id="tabPosition" :itemsSource="tabPositions" :selectedIndex="2"
                :selectedIndexChanged="positionSelected"></wj-combo-box>
        </div>
        <div>
            <label for="tabAlign">Tab Alignment</label>
            <wj-combo-box id="tabAlign" :itemsSource="tabAligns" :selectedIndexChanged="alignChanged"></wj-combo-box>
        </div>
        <div>
            <label for="isAnimated">isAnimated</label>
            <input id="isAnimated" type="checkbox" v-model="isAnimated" />
        </div>
        <div>
            <label for="customHeaders">Custom Headers</label>
            <input id="customHeaders" type="checkbox" @change="customHeaders" />
        </div>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { ref } from "vue";

const isAnimated = ref(true);
const tabAligns = ref("Left,Center,Right".split(","));
const tabPositions = ref("Left,Right,Above,Below".split(","));
const tabPanel = ref(null);

function positionSelected(e) {
    const selectedIndex = e.selectedIndex;
    const host = tabPanel.value.$el;
    tabPositions.value.forEach((pos, index) => {
        wjCore.toggleClass(host, `tabs-${pos.toLowerCase()}`, index == selectedIndex);
    });
}

function alignChanged(e) {
    tabPanel.value.$el.querySelector(".wj-tabheaders").style.textAlign = e.selectedItem;
}

function customHeaders(e) {
    wjCore.toggleClass(tabPanel.value.$el, "custom-headers", e.target.checked);
}
</script>

<style>
.wj-tabpanel {
    padding: 0 12px;
}

.wj-tabpane {
    padding: 12px;
}

.wj-tabheader:hover {
    outline: 2px solid rgba(90, 160, 215, .5);
}

/* custom-headers */
.wj-tabpanel.custom-headers .wj-tabpanes {
    border: none;
}

.wj-tabpanel.custom-headers>div>.wj-tabheaders {
    background: black;
    color: white;
    border: none;
}

.wj-tabpanel.custom-headers .wj-tabheaders .wj-tabheader.wj-state-active {
    background: white;
    color: black;
}

.wj-tabpanel.custom-headers .wj-tabheaders .wj-tabheader:not(.wj-state-active) {
    font-weight: normal;
}

.wj-tabpanel.custom-headers .wj-tabheaders .wj-tabheader.wj-state-active:after {
    display: none;
    /* hide underline */
}

/* tabs on the left */
.wj-tabpanel.tabs-left>div {
    display: flex;
    align-items: center;
}

.wj-tabpanel.tabs-left .wj-tabheaders {
    display: flex;
    flex-direction: column;
    min-width: 8em;
    border-right: 1px solid #ddd;
}

.wj-tabpanel.tabs-left .wj-tabheaders .wj-tabheader {
    text-align: right;
}

.wj-tabpanel.tabs-left .wj-tabpanes {
    display: flex;
    flex-grow: 1;
    border-top: none;
    overflow-x: hidden;
}

/* tabs on the right */
.wj-tabpanel.tabs-right>div {
    display: flex;
    align-items: center;
}

.wj-tabpanel.tabs-right .wj-tabheaders {
    display: flex;
    flex-direction: column;
    min-width: 8em;
    border-left: 1px solid #ddd;
    order: 1;
}

.wj-tabpanel.tabs-right .wj-tabheaders .wj-tabheader {
    text-align: left;
}

.wj-tabpanel.tabs-right .wj-tabpanes {
    display: flex;
    flex-grow: 1;
    border-top: none;
    overflow-x: hidden;
    order: 0;
}

/* tabs below */
.wj-tabpanel.tabs-below>div {
    display: flex;
    flex-direction: column;
    align-items: stretch;
}

.wj-tabpanel.tabs-below .wj-tabheaders {
    order: 1;
    /* headers after panes */
}

.wj-tabpanel.tabs-below .wj-tabpanes {
    order: 0;
}

.wj-tabpanel.tabs-below .wj-tabheaders .wj-tabheader.wj-state-active:after {
    top: 0;
    bottom: unset;
}

label {
    width: 8em;
    text-align: right;
    margin-right: 6px;
}
</style>