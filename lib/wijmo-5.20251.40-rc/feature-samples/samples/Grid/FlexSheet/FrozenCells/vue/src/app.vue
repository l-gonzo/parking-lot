<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet :initialized="initializeFlexSheet">
            <wj-sheet :name="'unbound'" :rowCount="30" :columnCount="12"></wj-sheet>
        </wj-flex-sheet>
        <button type="button" class="btn btn-default" @click="freezeCells">{{ isFrozen ? 'UnFreeze' : 'Freeze' }}</button>
    </div>
</template>

<script setup>
import { ref } from "vue";

const isFrozen = ref(false);
const flex = ref(null);

function initializeFlexSheet(flexref) {
    flexref.deferUpdate(() => {
        let colIdx, rowIdx;

        for (colIdx = 0; colIdx < flexref.columns.length; colIdx++) {
            for (rowIdx = 0; rowIdx < flexref.rows.length; rowIdx++) {
                flexref.setCellData(rowIdx, colIdx, colIdx + rowIdx);
            }
        }
    });

    flexref.selectedSheetChanged.addHandler(() => {
        if (flexref.frozenColumns > 0 || flexref.frozenRows > 0) {
            isFrozen.value = true;
        } else {
            isFrozen.value = false;
        }
    });
    flex.value = flexref;
}

function freezeCells() {
    flex.value.freezeAtCursor();
    if (flex.value.frozenColumns > 0 || flex.value.frozenRows > 0) {
        isFrozen.value = true;
    } else {
        isFrozen.value = false;
    }
}
</script>

<style>
.container-fluid .wj-flexsheet {
    height: 400px;
    margin: 6px 0;
}
</style>