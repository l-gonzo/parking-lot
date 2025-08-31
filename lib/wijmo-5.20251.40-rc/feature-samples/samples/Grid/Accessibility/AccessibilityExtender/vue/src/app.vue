<template>
    <main class="container-fluid">
        <div class="input-group">
            <div class="input-group-addon">
                <span class="glyphicon glyphicon-search"></span>
            </div>
            <input type="text" class="form-control" id="filter" placeholder="filter">
        </div>
        <!-- the grid -->
        <wj-flex-grid id="sample-grid" :alternatingRowStep="0" selectionMode="ListBox" :itemsSource="data"
            :initialized="initializeGrid">
        </wj-flex-grid>
    </main>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import * as gridPdf from "@mescius/wijmo.grid.pdf";
import * as wjcGrid from "@mescius/wijmo.grid";
import { AccessibilityExtender } from "./accessibility-extender";
import { ref, onMounted } from "vue";

const data = ref(null);
const _acX = ref(null);
const flex = ref(null);
const _toSearch = ref(null);

onMounted(function () {
    _acX.value = new AccessibilityExtender(flex.value);
    document.querySelector("#filter").addEventListener("input", (e) => {
        clearTimeout(_toSearch.value);
        _toSearch.value = setTimeout(() => {
            let search = e.target.value,
                rx = new RegExp(search, "i");
            flex.value.collectionView.filter = (item) => {
                return !search || JSON.stringify(item).match(rx) != null;
            };

            // notify users that a filter was applied
            setTimeout(() => {
                let msg = search ? "grid filtered on " + search : "filter removed";
                msg += ": " + flex.value.rows.length + " items displayed";
                _acX.value.alert(msg);
            }, 200);
        }, 900);
    });
});

function initializeGrid(ctl) {
    flex.value = ctl;
    data.value = _getData(100);
    flex.value.sortedColumn.addHandler((s, e) => {
        let col = s.columns[e.col];
        _acX.value.alert("column " + col.header + " sorted in " + (col.currentSort == "+" ? "ascending" : "descending") + " order");
    });
}

function _getData(count) {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        products = "Tents,Boots,Knives,Bows,Arrows,Sleeping Bags,Lamps".split(","),
        data = [];
    for (let i = 0; i < count; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            product: products[i % products.length],
            active: i % 5 != 0,
            downloads: Math.round(Math.random() * 200000),
            sales: Math.random() * 100000,
            expenses: Math.random() * 50000,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid {
    height: 300px;
    margin: 6px 0;
}

#sample-grid .wj-cell {
    border-right: none;
    padding: 8px 3px;
}
</style>