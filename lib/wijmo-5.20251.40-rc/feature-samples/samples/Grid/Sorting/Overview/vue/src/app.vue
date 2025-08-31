<template>
    <main class="container-fluid">
        <div className="panel-group">
            <div className="panel panel-default">
                <div className="panel-heading">
                    <h4 className="panel-title">
                    Set Sort Order
                    </h4>
                </div>
                <div className="panel-body">
                    <ul className="list-inline">
                    <li>FlexGrid </li>
                    <li>
                        <select id="cboFlexGridSortOrder" @change="cboFlexGridSortOrder_change"  aria-label="FlexGrid SortOrder">
                        <option value="AscDesc" selected>AscDesc</option>
                        <option value="DescAsc">DescAsc</option>
                        <option value="AscDescNone">AscDescNone</option>
                        <option value="DescAscNone">DescAscNone</option>
                        </select>
                    </li>
                    </ul>
                    <ul className="list-inline">
                    <li>Columns </li>
                    <li>
                        <select id="cboColumns" @change="cboColumns_change"  aria-label="Select Column">
                        <option value="-1" selected>--Select Column--</option>
                        </select>
                    </li>
                    <li>
                        <select id="cboColumnSortOrder" @change="cboColumnSortOrder_change" aria-label="Column SortOrder" disabled>
                        <option value="null" selected>Default</option>
                        <option value="AscDesc">AscDesc</option>
                        <option value="DescAsc">DescAsc</option>
                        <option value="AscDescNone">AscDescNone</option>
                        <option value="DescAscNone">DescAscNone</option>
                        </select>
                    </li>
                    </ul>
                    <ul className="list-inline" id="colList">
                    </ul>
                </div>
            </div>
        </div>
        <wj-flex-grid :deferResizing="true" :itemsSource="data" :initialized="flexInitialized" :sortOrder="'AscDesc'">
            <wj-flex-grid-column :binding="'id'" :header="'ID'" :width="60" :allowSorting="false"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'country'" :header="'Country'" :sortOrder="'AscDescNone'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'sales'" :header="'Sales'" :sortOrder="'DescAsc'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'expenses'" :header="'Expenses'"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { ref, onMounted } from "vue";
import * as wjGrid from '@mescius/wijmo.grid';

const data = ref(_getData());
const flex = ref(null);
const cboFlexGridSortOrderRef = ref(null);
const cboColumnsRef = ref(null);
const cboColumnSortOrderRef = ref(null);
const colListRef = ref(null);

onMounted(function () {
    cboFlexGridSortOrderRef.value = document.querySelector("#cboFlexGridSortOrder");
    cboColumnsRef.value = document.querySelector("#cboColumns");
    cboColumnSortOrderRef.value = document.querySelector("#cboColumnSortOrder");
    colListRef.value = document.querySelector("#colList");

    cboFlexGridSortOrderRef.value.value = wjGrid.SortOrder[flex.value.sortOrder];

    for (let c = 0; c < flex.value.columns.length; c++) {
      let col = flex.value.columns[c];
      if (col.allowSorting) {
        cboColumnsRef.value.options.add(new Option(col.header, c.toString()));
      }
      let sortOrder = flex.value.columns[c].sortOrder == null ? col.allowSorting ? 'Default' : 'null' : wjGrid.SortOrder[flex.value.columns[c].sortOrder];
      let li = document.createElement('li');
      let liContent = document.createElement('p');
      liContent.innerHTML = col.header + " - <b>" + sortOrder + "</b>";
      li.appendChild(liContent);
      colListRef.value.appendChild(li);
    }
});

function flexInitialized(flexgrid) {
    flex.value = flexgrid;
}

function cboFlexGridSortOrder_change() {
    flex.value.sortOrder = wjGrid.SortOrder[cboFlexGridSortOrderRef.value.value];
}

function cboColumns_change() {
    if (cboColumnsRef.value.value == "-1")
        cboColumnSortOrderRef.value.setAttribute('disabled', 'disabled');
    else {
        cboColumnSortOrderRef.value.removeAttribute('disabled');
        let selCol = parseInt(cboColumnsRef.value.value);
        cboColumnSortOrderRef.value.value = flex.value.columns[selCol].sortOrder == null ? null : wjGrid.SortOrder[flex.value.columns[selCol].sortOrder];
    }
}

function cboColumnSortOrder_change() {
    let selCol = parseInt(cboColumnsRef.value.value);
    let selSortOrder = cboColumnSortOrderRef.value.value;
    if (selSortOrder == 'null')
        selSortOrder = 'Default';
    if (selCol != -1) {
        flex.value.columns[selCol].sortOrder = selSortOrder == 'null' ? null : wjGrid.SortOrder[selSortOrder];
        colListRef.value.children[selCol].innerHTML = flex.value.columns[selCol].header + " - <b>" + selSortOrder + "</b>";
    }
}

function _getData() {
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < countries.length; i++) {
        data.push({
            id: i,
            country: countries[i],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid {
    height: 200px;
    margin: 10px 0;
}
</style>