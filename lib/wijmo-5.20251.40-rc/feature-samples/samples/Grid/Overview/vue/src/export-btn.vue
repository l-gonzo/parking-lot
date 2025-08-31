<template>
    <button class="btn btn-default btn-block" :disabled="preparing" @click="exportToExcel">
        <span v-if="!exporting">Export To Excel</span>
        <span v-else>Cancel ({{ percent(progress) }} done)</span>
    </button>
</template>

<script setup>
import { ref } from "vue";

const props = defineProps({
    exportService: Function,
    getFlex: Function,
});

const preparing = ref(false);
const exporting = ref(false);
const progress = ref(0);

function exportToExcel() {
    const resetState = () => {
        preparing.value = false;
        exporting.value = false;
        progress.value = 0;
    };
    if (!preparing.value && !exporting.value) {
        preparing.value = true;
        props.exportService.startExcelExport(
            props.getFlex(),
            () => {
                console.log("Export to Excel completed");
                resetState();
            },
            (err) => {
                console.error(`Export to Excel failed: ${err}`);
                resetState();
            },
            (prg) => {
                preparing.value = false;
                exporting.value = true;
                progress.value = prg;
            },
        );
        console.log("Export to Excel started");
    } else {
        exportService.cancelExcelExportAsync(() => {
            console.log("Export to Excel canceled");
            resetState();
        });
    }
}

function percent(value) {
    return `${Math.ceil(value)}%`;
}
</script>