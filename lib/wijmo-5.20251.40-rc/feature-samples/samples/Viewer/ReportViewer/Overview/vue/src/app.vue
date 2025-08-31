<template>
    <div class="container-fluid">
        <div class="col-md-12">
            <div class="row">
                <wj-report-viewer serviceUrl="https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/report"
                    filePath="ReportsRoot/Formatting/AlternateBackground.flxr" reportName="AlternateBackground"
                    :viewMode="viewMode" :mouseMode="mouseMode" :fullScreen="fullScreen" :zoomFactor="zoomFactor"
                    :viewModeChanged="viewModeChanged" :fullScreenChanged="fullScreenChanged" :zoomFactorChanged="zoomFactorChanged">
                </wj-report-viewer>
            </div>
            <br />
            <div class="row">
                <div class="form-horizontal">
                    <div class="form-group">
                        <div class="col-md-3">
                            <div class="checkbox">
                                <label>
                                    <input type="checkbox" v-model="continuousViewMode" />
                                    Continuous View Mode
                                </label>
                            </div>
                        </div>
                        <div class="col-md-3">
                            <wj-menu
                                :value="mouseMode"
                                :header="'Mouse Mode'"
                                :itemClicked="mouseModeChanged">
                                <wj-menu-item :value="mouseModes.SelectTool">
                                    SelectTool
                                </wj-menu-item>
                                <wj-menu-item :value="mouseModes.MoveTool">
                                    MoveTool
                                </wj-menu-item>
                                <wj-menu-item :value="mouseModes.RubberbandTool">
                                    RubberbandTool
                                </wj-menu-item>
                                <wj-menu-item :value="mouseModes.MagnifierTool">
                                    MagnifierTool
                                </wj-menu-item>
                            </wj-menu>
                        </div>
                        <div class="col-md-2">
                            <div class="checkbox">
                                <label>
                                    <input type="checkbox" v-model="fullScreen" /> Full Screen
                                </label>
                            </div>
                        </div>
                        <div class="col-mod-4">
                            <label class="col-md-2 control-label">Zoom Factor</label>
                            <div class="col-md-2">
                                <wj-input-number :value="zoomFactor" :min=0.05 :max=10 :step=0.1 format="n2" :valueChanged="zoomFactorValueChanged">
                                </wj-input-number>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup>
import * as viewer from "@mescius/wijmo.viewer";
import { ref } from "vue";

const viewMode = ref(viewer.ViewMode.Single);
const mouseMode = ref(viewer.MouseMode.SelectTool);
const fullScreen = ref(false);
const zoomFactor = ref(1);
const mouseModes = ref(viewer.MouseMode);

function viewModeChanged(sender) {
    viewMode.value = sender.viewMode;
}

function mouseModeChanged(sender) {
    if (sender.selectedItem) {
        mouseMode.value = sender.selectedItem.value;
    }
}

function fullScreenChanged(sender) {
    fullScreen.value = sender.fullScreen;
}

function zoomFactorChanged(sender) {
    zoomFactor.value = sender.zoomFactor;
}

function zoomFactorValueChanged(sender) {
    zoomFactor.value = sender.value;
}
</script>

<style>
    body {
        margin-bottom: 24px;
    }

    .container-fluid .wj-viewer {
        width: 100%;
        display: block;
    }
</style>