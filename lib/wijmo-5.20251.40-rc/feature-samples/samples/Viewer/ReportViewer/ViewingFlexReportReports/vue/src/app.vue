<template>
    <div class="container-fluid">
        <div class="row report-names">
            <label for="reports">Selected FlexReport Report:</label>
            <select id="reports" class="combobox" v-model="reportInfo">
                <optgroup v-for="cat in categories" :key="cat.name" :label="cat.text">
                    <option v-for="rep in cat.reports" :key="rep.fileName"
                        :value="cat.name + '/' + rep.fileName + '*' + rep.reportName">
                        {{ rep.reportTitle }}
                    </option>
                </optgroup>
            </select>
        </div>

        <wj-report-viewer
            serviceUrl="https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/report"
            :filePath="'ReportsRoot/' + filePath" :reportName="reportName" :paginated=true>
        </wj-report-viewer>
    </div>
</template>

<script setup>
import { getReports } from "./data";
import { ref, computed } from "vue";

const categories = ref(null);
const filePath = ref("");
const reportName = ref("");

const reportInfo = computed({
    get() {
        return `${filePath.value}*${reportName.value}`;
    },
    set(value) {
        let info = value.split('*');
        filePath.value = info[0];
        reportName.value = info[1];
    }
});

let reports = getReports(),
    sr = reports.selectedReport;
//
categories.value = reports.categories;
reportInfo.value = `${sr.categoryName}/${sr.reportName}.flxr*${sr.reportName}`;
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