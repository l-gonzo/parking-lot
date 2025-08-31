<template>
    <main class="container-fluid">
        <!-- the grid -->
        <wj-flex-grid :headersVisibility="'Column'" :initialized="initializeGrid">
            <wj-flex-grid-column :header="'Company'" :visible="false" :width="'*'" :isReadOnly="true"
                :allowDragging="false"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'CompanyName'" :header="'Company Name'" :width="'20*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'ContactName'" :header="'Contact Name'" :width="'15*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'ContactTitle'" :header="'Contact Title'"
                :width="'20*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'Address'" :header="'Address'" :width="'20*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'City'" :header="'City'" :width="'10*'"></wj-flex-grid-column>
            <wj-flex-grid-column :binding="'Country'" :header="'Country'" :width="'15*'"></wj-flex-grid-column>
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wjcGrid from "@mescius/wijmo.grid";
import { ref, onMounted } from "vue";

const flex = ref(null);
const _defaultRowHeight = ref(0);

onMounted(function () {
    // get some data
    wijmo.httpRequest("https://services.odata.org/Northwind/Northwind.svc/Customers?$format=json", {
        success: (xhr) => {
            let response = JSON.parse(xhr.responseText);
            flex.value.itemsSource = response.value;
            _updateGridLayout();
        },
    });
    _defaultRowHeight.value = flex.value.rows.defaultSize;
    flex.value.addEventListener(window, "resize", _updateGridLayout.bind(this));
});

function initializeGrid(flexref) {
    flexref.formatItem.addHandler((s, e) => {
        // show company summary on narrow layout
        if (e.panel == s.cells && e.col == 0) {
            let html = wijmo.format('<div class="item-header">{CompanyName}</div>' + '<div class="item-detail">{ContactName}, {ContactTitle}</div>' + '<div class="item-detail">{Address}, {City}, {Country}</div>', s.rows[e.row].dataItem);
            e.cell.innerHTML = html;
        }
    });
    flex.value = flexref;
}

function _updateGridLayout() {
    // show/hide columns
    let narrow = flex.value.hostElement.clientWidth < 600;
    flex.value.columns.forEach((col) => {
        col.visible = col.index == 0 ? narrow : !narrow;
    });
    // make rows taller on phone layout
    flex.value.rows.defaultSize = _defaultRowHeight.value * (narrow ? 3 : 1);
    // hide column headers on narrow layouts
    flex.value.headersVisibility = narrow ? wjcGrid.HeadersVisibility.None : wjcGrid.HeadersVisibility.Column;
}
</script>

<style>
/* set grid height */
.wj-flexgrid {
    height: 350px;
    -moz-user-select: none;
}

/* disable alternating rows */
.wj-alt:not(.wj-header):not(.wj-group):not(.wj-state-selected):not(.wj-state-multi-selected) {
    background: #fff;
}

/* format detail cells */
.item-header {
    font-weight: bold;
    font-size: 150%;
}

.item-detail {
    margin-left: 12px;
}
</style>