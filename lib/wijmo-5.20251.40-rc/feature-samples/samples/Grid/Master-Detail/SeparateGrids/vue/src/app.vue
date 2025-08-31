<template>
    <main class="container-fluid">
        <p>
            For example, the ComboBox below is used as a master control.
            Select a country from the combo and the grid below will show the items in that country:
        </p>

        <label>Select a country:
            <wj-combo-box :initialized="initCountriesCombo" :itemsSource="countries"
                :selectedIndexChanged="onCountriesSelectedIndexChanged" />
        </label>
        <wj-flex-grid :itemsSource="detailView" />

        <p>
            In the next example, The FlexGrid is used as the master
            control. Select an item on the grid and see the details
            in the controls below:
        </p>

        <h3>Master</h3>
        <wj-flex-grid :isReadOnly="true" :selectionMode="'Row'" :itemsSource="gridData" :initialized="initGridMaster"
            :selectionChanged="onSelectionChanged" />
        <h3>Detail</h3>
        <table class="tbl-spaced">
            <tbody>
                <tr>
                    <td>Country:</td>
                    <td>
                        <wj-combo-box id="theCountry" class="bnd-ctl" :itemsSource="countries"
                            :textChanged="setProperty.bind(this, 'country')" />
                    </td>
                </tr>
                <tr>
                    <td>Product:</td>
                    <td>
                        <wj-combo-box id="theProduct" class="bnd-ctl" :itemsSource="products"
                            :textChanged="setProperty.bind(this, 'product')" />
                    </td>
                </tr>
                <tr>
                    <td>Date:</td>
                    <td>
                        <wj-input-date id="theDate" class="bnd-ctl" :valueChanged="setProperty.bind(this, 'date')" />
                    </td>
                </tr>
                <tr>
                    <td>Sales:</td>
                    <td>
                        <wj-input-number id="theSales" class="bnd-ctl" :format="'n2'" :step="10"
                            :valueChanged="setProperty.bind(this, 'sales')" />
                    </td>
                </tr>
                <tr>
                    <td>Expenses:</td>
                    <td>
                        <wj-input-number id="theExpenses" class="bnd-ctl" :format="'n2'" :step="10"
                            :valueChanged="setProperty.bind(this, 'expenses')" />
                    </td>
                </tr>
            </tbody>
        </table>

        <p></p>
    </main>
</template>

<script setup>
import { CollectionView, Control, DateTime, isString } from "@mescius/wijmo";
import { ref, onMounted } from "vue";

const countries = ref("US,Germany,UK,Japan,Italy,Greece".split(","));
const products = ref("Phones,Cars,Stereos,Watches,Computers".split(","));
const gridData = ref(null);
const detailView = ref(null);
const theGridMaster = ref(null);
const countriesCombo = ref(null);

onMounted(function () {
    // initalize top grid/detail
    gridData.value = getData();

    detailView.value = new CollectionView(gridData.value, {
        filter: function (item) {
            return item.country === countriesCombo.value.text;
        },
    });

    // initialize bottom detail
    setTimeout(() => {
        onSelectionChanged();
    });
});

function onCountriesSelectedIndexChanged() {
    if (detailView.value) {
        detailView.value.refresh();
    }
}

function onSelectionChanged() {
    if (theGridMaster.value && theGridMaster.value.collectionView) {
        var item = theGridMaster.value.collectionView.currentItem;
        var bndCtls = document.querySelectorAll(".bnd-ctl");
        for (var i = 0; i < bndCtls.length; i++) {
            var host = bndCtls[i];
            var prop = host.id.substr(3).toLowerCase();
            var ctl = Control.getControl(host);
            if (isString(item[prop])) {
                ctl["text"] = item[prop];
            } else {
                ctl["value"] = item[prop];
            }
        }
    }
}

function setProperty(prop, sender) {
    var v = theGridMaster.value.collectionView;
    if (v) {
        var val = prop === "country" || prop === "product" ? sender.text : sender.value;
        v.editItem(v.currentItem);
        v.currentItem[prop] = val;
        v.commitEdit();
    }
}

function getData() {
    var data = [],
        countriesList = countries.value,
        productsList = products.value;
    for (var i = 0; i < 50; i++) {
        data.push({
            id: i,
            country: countriesList[Math.floor(Math.random() * countriesList.length)],
            product: productsList[Math.floor(Math.random() * productsList.length)],
            date: DateTime.addDays(new Date(), i),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}

function initGridMaster(theGridMasterref) {
    theGridMaster.value = theGridMasterref;
}

function initCountriesCombo(countriesComboref) {
    countriesCombo.value = countriesComboref;
}
</script>

<style>
.wj-flexgrid {
    max-height: 220px;
    margin: 6px 0px;
}

.tbl-spaced td {
    vertical-align: middle;
    margin: 3px;
}

body {
    margin-bottom: 24pt;
}
</style>