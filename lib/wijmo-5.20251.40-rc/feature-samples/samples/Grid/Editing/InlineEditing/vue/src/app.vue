<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :isReadOnly=true selectionMode="None" headersVisibility="Column" :itemsSource="data"
            :initialized="initializeGrid">
            <wj-flex-grid-column binding="id" header="ID" :width=50 :isReadOnly=true></wj-flex-grid-column>
            <wj-flex-grid-column binding="country" header="Country" :isRequired=true
                :dataMap="countries"></wj-flex-grid-column>
            <wj-flex-grid-column binding="sales" header="Sales" format="n2"></wj-flex-grid-column>
            <wj-flex-grid-column binding="expenses" header="Expenses" format="n2"></wj-flex-grid-column>
            <wj-flex-grid-column binding="buttons" header="Edit" :width=160>
            </wj-flex-grid-column>
        </wj-flex-grid>

        <!-- template for buttons on items in view mode -->
        <div id="tplBtnViewMode" style="display:none">
            <button id="btnEdit" class="btn btn-default btn-sm">
                <span class="glyphicon glyphicon-pencil"></span> Edit
            </button>
            <button id="btnDelete" class="btn btn-default btn-sm">
                <span class="glyphicon glyphicon-remove"></span> Delete
            </button>
            <div>

                <!-- template for buttons on items in edit mode -->
                <div id="tplBtnEditMode" style="display:none">
                    <button id="btnOK" class="btn btn-primary btn-sm">
                        <span class="glyphicon glyphicon-ok"></span> OK
                    </button>
                    <button id="btnCancel" class="btn btn-warning btn-sm">
                        <span class="glyphicon glyphicon-ban-circle"></span> Cancel
                    </button>
                </div>
            </div>
        </div>
    </main>  
</template>

<script setup>
import * as wjcCore from "@mescius/wijmo";
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref } from "vue";

const data = ref([]);
const countries = ref(["US", "Germany", "UK", "Japan", "Italy", "Greece"]);
const flex = ref(null);
const _currentEditItem = ref(null);

function initializeGrid(flexref) {
    flex.value = flexref;
    data.value = _getData();
    flexref.rows.defaultSize = 40;
    // custom formatter to paint buttons and editors
    flexref.formatItem.addHandler((s, e) => {
        if (e.panel == s.cells) {
            let col = s.columns[e.col],
                item = s.rows[e.row].dataItem;
            if (item == _currentEditItem.value) {
                // create editors and buttons for the item being edited
                switch (col.binding) {
                    case "buttons":
                        e.cell.innerHTML = document.getElementById("tplBtnEditMode").innerHTML;
                        e.cell["dataItem"] = item;
                        break;
                    case "country":
                    case "sales":
                    case "expenses":
                        e.cell.innerHTML = '<input class="form-control" ' + 'id="' + col.binding + '" ' + 'value="' + s.getCellData(e.row, e.col, true) + '"/>';
                        break;
                }
            } else {
                // create buttons for items not being edited
                switch (col.binding) {
                    case "buttons":
                        e.cell.innerHTML = document.getElementById("tplBtnViewMode").innerHTML;
                        e.cell["dataItem"] = item;
                        break;
                }
            }
        }
    });

    // handle button clicks
    flexref.addEventListener(flexref.hostElement, "click", (e) => {
        let targetBtn;
        if (e.target instanceof HTMLButtonElement) {
            targetBtn = e.target;
        } else if (e.target instanceof HTMLSpanElement && e.target.classList.contains("glyphicon")) {
            targetBtn = e.target.parentElement;
        }
        if (targetBtn) {
            // get button's data item
            let item = wjcCore.closest(targetBtn, ".wj-cell")["dataItem"];
            // handle buttons
            switch (targetBtn.id) {
                // start editing this item
                case "btnEdit":
                    _editItem(item);
                    break;
                // remove this item from the collection
                case "btnDelete":
                    flexref.collectionView.remove(item);
                    break;
                // commit edits
                case "btnOK":
                    _commitEdit();
                    break;
                // cancel edits
                case "btnCancel":
                    _cancelEdit();
                    break;
            }
        }
    });

    // exit edit mode when scrolling the grid or losing focus
    flexref.scrollPositionChanged.addHandler(_cancelEdit.bind(this));
    flexref.lostFocus.addHandler(_cancelEdit.bind(this));
}

function _getData() {
    // create some random data
    let data = [];
    for (let i = 0; i < countries.value.length; i++) {
        data.push({
            id: i,
            country: countries.value[i],
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
            overdue: i % 4 == 0,
        });
    }
    return data;
}

function _editItem(item) {
    _cancelEdit();
    _currentEditItem.value = item;
    flex.value.invalidate();
}

function _commitEdit() {
    if (_currentEditItem.value) {
        flex.value.columns.forEach((col) => {
            let input = flex.value.hostElement.querySelector("#" + col.binding);
            if (input) {
                let value = wjcCore.changeType(input.value, col.dataType, col.format);
                if (wjcCore.getType(value) == col.dataType) {
                    _currentEditItem.value[col.binding] = value;
                }
            }
        });
    }
    _currentEditItem.value = null;
    flex.value.invalidate();
}

function _cancelEdit() {
    if (_currentEditItem.value) {
        _currentEditItem.value = null;
        flex.value.invalidate();
    }
}
</script>

<style>
.wj-flexgrid {
    max-height: 200px;
    margin-bottom: 12px;
}

body {
    margin-bottom: 48px;
}
</style>