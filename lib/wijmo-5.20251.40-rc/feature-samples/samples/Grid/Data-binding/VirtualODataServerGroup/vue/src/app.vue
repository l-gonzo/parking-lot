<template>
    <main class="container-fluid">
        <div>
            <h4>ODataVirtualCollectionView with server-based grouping</h4>
            <wj-flex-grid :itemsSource="virtualOrderDetails" :isReadOnly="true"  :initialized="flexInitialized">
                <wj-flex-grid-filter :defaultFilterType="'Condition'" />
                <wj-flex-grid-column :binding="'AccountNumber'" :header="'Account Number'" :dataType="'String'"
                    :visible="false" />
                <wj-flex-grid-column :binding="'PurchaseOrderNumber'" :header="'Purchase Order Number'"
                    :dataType="'String'" :width="'*'" :minWidth="200" />
                <wj-flex-grid-column :binding="'SalesOrderNumber'" :header="'Sales Order Number'" :dataType="'String'"
                    :width="'*'" :minWidth="200" />
                <wj-flex-grid-column :binding="'SubTotal'" :header="'Sub Total'" :dataType="'Number'" />
                <wj-flex-grid-column :binding="'TaxAmt'" :header="'Tax Amount'" :dataType="'Number'" />
                <wj-flex-grid-column :binding="'Freight'" :header="'Freight'" :dataType="'Number'" />
                <wj-flex-grid-column :binding="'TotalDue'" :header="'Total Due'" :dataType="'Number'" />
                <wj-flex-grid-column :binding="'ModifiedDate'" :header="'Modified Date'" :dataType="'Date'"
                    :format="'d'" />
            </wj-flex-grid>
        </div>
    </main>
</template>

<script setup>
import * as wjcOData from "@mescius/wijmo.odata";
import { ref } from "vue";

const url = "https://demodata.mescius.io/adventureworks/odata/v1/";
const tableName = "SalesOrderHeaders";
const fields = "AccountNumber,PurchaseOrderNumber,SalesOrderNumber,SubTotal,TaxAmt,Freight,TotalDue,ModifiedDate".split(',');
const flexGrid = ref(null);

const virtualOrderDetails = ref(
    new wjcOData.ODataVirtualCollectionView(url, tableName, {
        fields: fields,
        groupOnServer: true,
        groupDescriptions: ["AccountNumber"],
        loading: () => toggleSpinner(flexGrid.value, true),
        loaded: () => toggleSpinner(flexGrid.value, false)
    }),
);
function flexInitialized(grid) {
    flexGrid.value = grid;
}
//show gif loader while data loading
function toggleSpinner(grid, show) {
    let _rect = grid.controlRect;
    let elem = grid.hostElement.querySelector(".spinner");
    if (!elem) elem = wijmo.createElement(`<div class='spinner' style="left:${_rect.left}px;top:${_rect.top}px;width:${_rect.width}px;height:${_rect.height}px;"><img src="resources/Rounded%20blocks.gif"></div>`, grid.hostElement);
    elem.style.display = show ? "block" : "none";
}
</script>

<style>
.wj-flexgrid {
    height: 350px;
}

body {
    margin-bottom: 24pt;
}

.spinner{
    position: absolute;
    z-index: 10;
    opacity: .5;
}
.spinner img {
    margin: auto;
    position: relative;
    top:40%;
    left:45%;
}
</style>