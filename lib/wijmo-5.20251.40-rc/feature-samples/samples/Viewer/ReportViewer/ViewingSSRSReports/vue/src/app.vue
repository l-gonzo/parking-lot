<template>
    <div class="container-fluid">
        <div class="row report-names">
            <label for="reports">Selected SSRS Report:</label>
            <select id="reports" class="combobox" v-model="filePath">
                <optgroup v-for="cat in categories" :key="cat.name" :label="cat.text">
                    <option v-for="rep in cat.reports" :key="rep.reportPath" :value="'c1ssrs/' + rep.reportPath">
                        {{ rep.reportTitle }}
                    </option>
                </optgroup>
            </select>
        </div>

        <wj-report-viewer
            serviceUrl="https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/report"
            :filePath="filePath">
        </wj-report-viewer>
    </div>
</template>

<script setup>
import { getReports } from "./data";
import { ref } from "vue";

const categories = ref(null);
const filePath = ref("");

let reports = getReports();
//
categories.value = reports.categories;
filePath.value = `c1ssrs/${reports.selectedReport.categoryName}/${reports.selectedReport.reportName}`;
</script>

<style>
body {
    margin-bottom: 24px;
}

label {
    margin-right: 3px;
}

.container-fluid .wj-viewer {
    width: 100%;
    display: block;
}

.report-names {
    margin: 10px;
}

@media print {
    .report-names {
        display: none;
    }
}
</style>