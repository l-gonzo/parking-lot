<template>
    <main class="container-fluid">
        <div id="feature-options" class="row">
            <div class="col-sm-6">
                <label for="lazyload">
                    <input id="lazyload" type="radio" name="feature" value="groupLazyLoading" checked ="toggleFeature('lazyload')" @change="toggleFeature('lazyload')"/>
                    Lazy-load grouping
                </label>
                <br />
                <label for="groupServer">
                    <input id="groupServer" type="radio" name="feature" value="groupOnServer" 
                        @change="toggleFeature('groupOnServer')" />
                    Server-based group
                </label>
            </div>
            <div class="col-sm-6">
                <label for="paging">
                    Paging
                    <input ref="inpCbRef" id='paging' type="checkbox" checked @change="toggleFeature('paging')">
                </label>
            </div>
        </div>

        <wj-collection-view-navigator :byPage="true"
            :initialized="pagerInitialized"></wj-collection-view-navigator>
        <wj-flex-grid :initialized="flexInitialized" :isReadOnly="isReadOnly"
            :autoGenerateColumns="false">
            <wj-flex-grid-filter :defaultFilterType="'Condition'" />
            <wj-flex-grid-column :binding="'AccountNumber'" :header="'Account Number'" :dataType="'String'"
                :visible="false" />
            <wj-flex-grid-column :binding="'PurchaseOrderNumber'" :header="'Purchase Order Number'" :dataType="'String'"
                :width="'*'" :minWidth="200" />
            <wj-flex-grid-column :binding="'SalesOrderNumber'" :header="'Sales Order Number'" :dataType="'String'"
                :width="'*'" :minWidth="200" />
            <wj-flex-grid-column :binding="'SubTotal'" :header="'Sub Total'" :dataType="'Number'" />
            <wj-flex-grid-column :binding="'TaxAmt'" :header="'Tax Amount'" :dataType="'Number'" />
            <wj-flex-grid-column :binding="'Freight'" :header="'Freight'" :dataType="'Number'" />
            <wj-flex-grid-column :binding="'TotalDue'" :header="'Total Due'" :dataType="'Number'" />
            <wj-flex-grid-column :binding="'ModifiedDate'" :header="'Modified Date'" :dataType="'Date'" :format="'d'" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { ODataCollectionView } from "@mescius/wijmo.odata";
import { ref } from "vue";

const url = "https://demodata.mescius.io/adventureworks/odata/v1/";
const tableName = "SalesOrderHeaders";
const fields = "AccountNumber,PurchaseOrderNumber,SalesOrderNumber,SubTotal,TaxAmt,Freight,TotalDue,ModifiedDate".split(',');

const isReadOnly = ref(true);
const cvSettings = ref({
    fields: fields,
    sortOnServer: true,
    filterOnServer: true,
    groupOnServer: true,
    groupLazyLoading: true,
    groupDescriptions: ["AccountNumber"],
    pageSize: 10,
    loading: () => toggleSpinner(flexGrid.value, true),
    loaded: () => toggleSpinner(flexGrid.value, false)
});
const flexGrid = ref(null);
const pager = ref(null);
const inpCbRef = ref(null);
function pagerInitialized(pagerCtrl){
    pager.value = pagerCtrl;
}
function flexInitialized(grid) {
    flexGrid.value = grid;
    const cv = new ODataCollectionView(url, tableName, cvSettings.value);
    flexGrid.value.itemsSource = cv;
    pager.value.cv = cv;
}

function toggleFeature(feature) {
    const pageChecker = inpCbRef.value;
    if (feature === "groupOnServer") {
        cvSettings.value.groupLazyLoading = false;
    } else if(feature == "lazyload") {
        cvSettings.value.groupLazyLoading = true;
    }
    if(feature =="paging"){
        cvSettings.value.pageSize = pageChecker.checked ? 10 : 0;
        pager.value.hostElement.style.display = pageChecker.checked ? "inline-flex" : "none";
    }
    const cv = new ODataCollectionView(url, tableName, cvSettings.value);
    flexGrid.value.itemsSource = cv;
    pager.value.cv = cv;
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
    height: 400px;
    margin: 6px 0;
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