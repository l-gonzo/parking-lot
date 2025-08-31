<template>
    <main class="container-fluid">
        <wj-flex-grid :initialized="flexInitialized"></wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcCore from "@mescius/wijmo";
import { ref, onMounted } from "vue";

null;
const flex = ref(null);

onMounted(function () {
    update();
});

function flexInitialized(flexref) {
    flex.value = flexref;
}

function update() {
    if (flex.value) {
        flex.value.allowResizing = wjcGrid.AllowResizing.Both;
        flex.value.allowDragging = wjcGrid.AllowDragging.Both;

        let r, c, i;
        // add 50 rows, 10 columns
        for (r = 0; r < 50; r++) {
            flex.value.rows.push(new wjcGrid.Row());
        }
        for (c = 0; c < 10; c++) {
            flex.value.columns.push(new wjcGrid.Column());
        }

        // populate the scrollable area
        for (r = 0; r < flex.value.rows.length; r++) {
            for (c = 0; c < flex.value.columns.length; c++) {
                flex.value.setCellData(r, c, "r" + r + ",c" + c);
            }
        }

        // add 3 rows to the column header and 3 columns to the row header panels
        for (i = 0; i < 3; i++) {
            flex.value.columnHeaders.rows.insert(0, new wjcGrid.Row());
            flex.value.rowHeaders.columns.insert(0, new wjcGrid.Column());
        }

        // populate the fixed area
        let p = flex.value.columnHeaders;
        for (r = 0; r < p.rows.length; r++) {
            for (c = 0; c < p.columns.length; c++) {
                p.setCellData(r, c, "cHdr r" + r + ",c" + c);
            }
        }
        p = flex.value.rowHeaders;
        for (r = 0; r < p.rows.length; r++) {
            for (c = 0; c < p.columns.length; c++) {
                p.setCellData(r, c, "rHdr r" + r + ",c" + c);
            }
        }
        p = flex.value.topLeftCells;
        for (r = 0; r < p.rows.length; r++) {
            for (c = 0; c < p.columns.length; c++) {
                p.setCellData(r, c, "tl r" + r + ",c" + c);
            }
        }
    }
}
</script>

<style>
.wj-flexgrid {
    height: 400px;
    margin: 6px 0;
}
</style>