<template>
    <div class="container-fluid">
        <div class="row">
            <div id="feature-options"  class="col-sm-6">
                <label for="lazyload">
                    <input id="lazyload" type="radio" name="feature" value="lazyLoadGrouping" checked
                        @change="toggleFeature('lazyload')" />
                    Server Side Grouping with group lazy-loading
                </label>
                <br />
                <label for="groupServer">
                    <input id="groupServer" type="radio" name="feature" value="groupOnServer" 
                        @change="toggleFeature('groupServer')" />
                    Server Side Grouping
                </label>
                <br />
                <label for="virtual">
                    <input id="virtual" type="radio" name="feature" value="virtualGrouping" 
                        @change="toggleFeature('virtual')" />
                    Server Side Grouping with virtualization
                </label>


            </div>
            <div class="col-sm-6">
                <label for="paging">
                    Paging
                    <input ref="inpCbRef" id='paging' type="checkbox" checked @change="toggleFeature('paging')" > 
                </label>
            </div>
        </div>
        <wj-collection-view-navigator :cv="view" :byPage="true"
            :initialized="pagerInitialized"></wj-collection-view-navigator>
        <wj-flex-grid :initialized="flexInitialized" :itemsSource="view" :isReadOnly="isReadOnly"
            :autoGenerateColumns="false">
            <wj-flex-grid-filter :defaultFilterType="'Condition'" />
            <wj-flex-grid-column binding="OrderId" header="Order ID" />
            <wj-flex-grid-column binding="StockItem" header="Stock Item" :width="'*'" :minWidth="200" />
            <wj-flex-grid-column binding="Color" header="Color" />
            <wj-flex-grid-column binding="Quantity" header="Quantity" :dataType="'Number'" format="n0" />
            <wj-flex-grid-column binding="UnitPrice" header="Unit Price" :dataType="'Number'" format="n2" />
            <wj-flex-grid-column binding="Date" header="Date" :dataType="'Date'" format="d" />
            <wj-flex-grid-column binding="IsChillerStock" header="Is Chiller Stock" :dataType="'Boolean'" />
        </wj-flex-grid>
    </div>
</template>

<script setup>
import { RestGroupCollectionView } from "./rest-group-collection-view";
import { ref } from "vue";

// field info for PurchaseOrders table
const fields = 'OrderId,StockItem,Color,State,City,Quantity,UnitPrice,Date,IsChillerStock'.split(',');

const inpCbRef = ref(null);
const isReadOnly = ref(true);
const _isFirstLoad = ref(true);
const settings = {
    fields: fields,
    virtualization: false,
    groupLazyLoading: true,
    groupDescriptions: ["State", "City"],
    pageSize: 10,
    loading: () => {
        toggleSpinner(flexGrid.value, true);
    },
    loaded: (s, e) => {
        toggleSpinner(flexGrid.value, false);
        if (_isFirstLoad.value) {
            _isFirstLoad.value = false;
            // select first group row
            setTimeout(() => {
                flexGrid.value.select(0, 0);
            });
        }
    },
};
const view = ref(null);
const flexGrid = ref(null);
const pager = ref(null);

//create RestGroupCollectionView instance 
//with settings for default server grouping on first load
view.value = new RestGroupCollectionView('purchaseorders', settings);

function pagerInitialized(pagerCtrl){
    pager.value = pagerCtrl;
}
function flexInitialized(grid) {
    flexGrid.value = grid;
}

function toggleFeature(feature) {
    const pageChecker = inpCbRef.value;
    _isFirstLoad.value = true;
    if (feature === "groupServer") {
        settings.virtualization = false;
        settings.groupLazyLoading = false;
    } else if (feature === "virtual") {
        settings.virtualization = true;
        settings.groupLazyLoading = false;
        if (!shouldPagingEnabled(settings, pageChecker.checked)) {
            pageChecker.checked = false;
            pager.value.hostElement.style.display = pageChecker.checked ? "inline-flex" : "none";
            alert("Paging cannot be enabled with Virtualization!");
        }
    } else if (feature === "lazyload") {
        settings.virtualization = false;
        settings.groupLazyLoading = true;
    }
    if(feature === "paging"){
        if (!shouldPagingEnabled(settings, pageChecker.checked)) {
            pageChecker.checked = false;
            alert("Paging cannot be enabled with Virtualization!");
            return;
        }
        settings.pageSize = pageChecker.checked ? 10 : 0;
        pager.value.hostElement.style.display = pageChecker.checked ? "inline-flex" : "none";
    }
    const cv = new RestGroupCollectionView("purchaseorders", settings);
    flexGrid.value.itemsSource = cv;
    pager.value.cv = cv;

}
function shouldPagingEnabled(settings, paging) {
    if (settings.virtualization && paging) {
        settings.pageSize = 0;
        return false;
    }
    return true;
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
body {
    margin-bottom: 36pt;
    margin-top: 10px;
}

.wj-flexgrid {
    height: 400px;
}

.spinner {
    position: absolute;
    z-index: 10;
    opacity: .5;
}

.spinner img {
    margin: auto;
    position: relative;
    top: 40%;
    left: 45%;
}

label{
    padding: 0 10px;
}

.wj-pager{
    margin-bottom: 5px;
}
</style>