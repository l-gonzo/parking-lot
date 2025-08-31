<template>
    <div class="container-fluid">
        <label>

            <input id="paging" type="radio" name="viewtype" value="paging" checked
                @change="toggleFeature('paging')" />Paging
        </label>

        <label>

            <input id="virtualization" type="radio" name="viewtype" value="virtualization"
                @change="toggleFeature('virtualization')" />Virtualization
        </label>

        <br />

        <wj-collection-view-navigator v-if="enablePaging" ref="navRef" :cv="view" :by-page="true" />

        <wj-flex-grid :initialized="flexInitialized" :is-read-only="isReadOnly" :items-source="view">
            <wj-flex-grid-filter />
        </wj-flex-grid>
    </div>
</template>

<script setup>
import { RestCollectionViewExt } from "./rest-collection-view-ext";
import { ref } from "vue";

//
// field info for PurchaseOrders table
const fields = 'OrderId,StockItem,Color,State,City,Quantity,UnitPrice,Date,IsChillerStock'.split(',');

const enablePaging = ref(true);
const isReadOnly = ref(true);
const settings = {
    fields: fields,
    pageSize: 100,
    loading: () => {
        toggleSpinner(flexGrid.value, true);
    },
    loaded: () => {
        toggleSpinner(flexGrid.value, false);
    },
};
const view = ref(null);
const flexGrid = ref(null);

//create RestCollectionViewExt instance 
view.value = new RestCollectionViewExt('purchaseorders', settings);

function flexInitialized(grid) {
    flexGrid.value = grid;
}

//toggle b/w paging and virtualization
function toggleFeature(feature) {
    if (feature === "paging") {
        enablePaging.value = true;
        view.value.pageSize = 100;
        view.value.virtualization = false;
    } else {
        enablePaging.value = false;
        view.value.pageSize = 0;
        view.value.virtualization = true;
    }
}

// show gif loader while data loading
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

label {
    padding-right: 10px;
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
</style>