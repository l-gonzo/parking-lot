<template>
    <div class="container-fluid">
        <!-- the flexsheet -->
        <wj-flex-sheet :initialized="initializeFlexSheet">
            <wj-sheet :name="'Table'" :rowCount="20" :columnCount="7"></wj-sheet>
        </wj-flex-sheet>
        <div class="well well-lg" v-if="selectedTable != null">
            <h4>Table Style Options</h4>
            <div>
                <label>
                    <input class="form-check-input" type="checkbox" v-model="selectedTable.showHeaderRow">
                    Header Row
                </label>
                <label>
                    <input class="form-check-input" type="checkbox" v-model="selectedTable.showTotalRow">
                    Total Row
                </label>
            </div>
            <div>
                <label>
                    <input class="form-check-input" type="checkbox" v-model="selectedTable.showBandedRows">
                    Banded Rows
                </label>
                <label>
                    <input class="form-check-input" type="checkbox" v-model="selectedTable.showBandedColumns">
                    Banded Columns
                </label>
            </div>
            <div>
                <label>
                    <input class="form-check-input" type="checkbox" v-model="selectedTable.alterFirstColumn">
                    First Column
                </label>
                <label>
                    <input class="form-check-input" type="checkbox" v-model="selectedTable.alterLastColumn">
                    Last Column
                </label>
            </div>
            <div>
                <label style="width:auto">Built-in Styles:</label>
                <wj-combo-box :itemsSource="tableStyleNames" :isEditable="false"
                    :initialized="cboTableStylesInit"></wj-combo-box>
            </div>
        </div>
    </div>
</template>

<script setup>
import { getTableData } from "./data";
import { ref } from "vue";

const flex = ref(null);
const cboTableStyles = ref(null);
const tableStyleNames = ref([]);
const selectedTable = ref(null);

function initializeFlexSheet(flexref) {
    let tableStyle, table, i;

    tableStyleNames.value = [];
    for (i = 1; i <= 21; i++) {
        tableStyleNames.value.push("TableStyleLight" + i);
    }
    for (i = 1; i <= 28; i++) {
        tableStyleNames.value.push("TableStyleMedium" + i);
    }
    for (i = 1; i <= 11; i++) {
        tableStyleNames.value.push("TableStyleDark" + i);
    }

    tableStyle = flexref.getBuiltInTableStyle("TableStyleDark9");
    table = flexref.selectedSheet.addTableFromArray(2, 1, getTableData(10), null, "Table1", tableStyle, { showTotalRow: true });

    flexref.selectionChanged.addHandler((sender, args) => {
        let selection = args.range;
        if (selection.isValid) {
            _getSelectedTable(selection, flexref);
        } else {
            selectedTable.value = null;
        }
    });

    flexref.updatedLayout.addHandler(() => {
        if (flexref.selection && flexref.selection.isValid) {
            _getSelectedTable(flexref.selection, flexref);
        } else {
            selectedTable.value = null;
        }
    });
    flex.value = flexref;
}

function cboTableStylesInit(cboTableStylesref) {
    cboTableStylesref.selectedIndexChanged.addHandler(() => {
        // apply the table style for the selected table
        if (selectedTable.value) {
            var tableStyle = flex.value.getBuiltInTableStyle(cboTableStylesref.selectedValue);
            selectedTable.value.style = tableStyle;
        }
    });
    if (selectedTable.value) {
        cboTableStylesref.selectedValue = selectedTable.value.style.name;
    }

    cboTableStyles.value = cboTableStylesref;
}

function _getSelectedTable(selection, flexSheet) {
    selectedTable.value = flexSheet.selectedSheet.findTable(selection.row, selection.col);
    if (selectedTable.value && cboTableStyles.value) {
        var tableStyle = flexSheet.getBuiltInTableStyle(selectedTable.value.style.name);
        if (tableStyle) {
            cboTableStyles.value.selectedValue = tableStyle.name;
        }
    }
}
</script>

<style>
.container-fluid .wj-flexsheet {
    height: 400px;
    margin: 6px 0;
}
</style>