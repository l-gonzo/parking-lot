<template>
  <main class="container-fluid">
    <wj-flex-grid :itemsSource="data" :initialized="initializeGrid">
      <wj-flex-grid-column
        v-for="col in initialCols"
        :key="getUniqueKey(col.binding)"
        :header="col.header"
        :binding="col.binding"
        :width="col.width"
        :dataMap="getDataMap(col.binding)"
        :editor="getEditor(col.binding)"
        :cellTemplate="getTemp(col.binding)"
      >
        <div v-if="hasTemplate(col.binding)">
          <wj-flex-grid-cell-template cellType="Cell" v-slot="cell">
            <span v-html="getTemplate(col.binding, cell).html"></span>
          </wj-flex-grid-cell-template>
        </div>
      </wj-flex-grid-column>
      <wj-flex-grid-filter
        :initialized="initializeFilter"
      ></wj-flex-grid-filter>
    </wj-flex-grid>
    <button class="btn btn-default" @click="saveLayout">Save State</button>
    <button class="btn btn-default" @click="restoreLayout">
      Restore State
    </button>
  </main>
</template>

<script setup>
import "@mescius/wijmo.vue2.input";
import "@mescius/wijmo.vue2.grid";
import "@mescius/wijmo.vue2.core";
import { CellMaker } from "@mescius/wijmo.grid.cellmaker";
import { ComboBox } from "@mescius/wijmo.input";
import { DataMap } from "@mescius/wijmo.grid";
import * as dataService from "./data.js";
import { ref, toRaw } from "vue";

const data = ref(new wijmo.CollectionView(dataService.getData()));
const initialCols = ref([
    { header: "ID", binding: "id" },
    {
        header: "Country",
        binding: "country",
        width: 200,
    },
    {
        header: "Products",
        binding: "products",
        width: 200,
    },
    { header: "Downloads", binding: "downloads" },
    { header: "Custom Button", binding: "button", width: 200 },
]);
const editors = ref({
    comboBox: new ComboBox(document.createElement("div"), {
        itemsSource: dataService.getProducts(),
        selectedValuePath: "id",
        displayMemberPath: "name",
    }),
});
const flexGrid = ref(null);
const filter = ref(null);

function initializeGrid(flex) {
    flexGrid.value = flex;
}

function initializeFilter(filterref) {
    filter.value = filterref;
}

function getDataMap(binding) {
    const map = new DataMap(dataService.getCountries(), "id", "name");
    if (binding === "country") {
        return map;
    }
    return undefined;
}

function getEditor(binding) {
    if (binding === "products") {
        return editors.value.comboBox;
    }
    return undefined;
}

function getTemp(binding) {
    if (binding === "button") {
        return CellMaker.makeButton({
            text: "<b>${item.products}</b> Button",
            click: (e, ctx) => {
                alert("Button clicked: " + ctx.item.id);
            },
        });
    }
    return undefined;
}

function hasTemplate(binding) {
    return binding === "downloads";
}

function getTemplate(binding, cellCtx) {
    if (binding === "downloads") {
        return {
            html: cellCtx.item.downloads > 10000 ? `<span class="high-val">${cellCtx.item[binding]}</span>` : `<span class="low-val">${cellCtx.item[binding]}</span>`,
        };
    }
    return undefined;
}

function getUniqueKey(binding) {
    return binding + Math.round(Math.random() * 500);
}

function saveLayout() {
    var state = {
        columns: flexGrid.value.columnLayout,
        filterDefinition: filter.value.filterDefinition,
        sortDescriptions: flexGrid.value.collectionView.sortDescriptions.map(function (sortDesc) {
            return {
                property: sortDesc.property,
                ascending: sortDesc.ascending,
            };
        }),
    };
    localStorage["GridStateVue"] = JSON.stringify(state);
}

function restoreLayout() {
    var json = localStorage["GridStateVue"];
    if (json) {
        var state = JSON.parse(json);
        //
        // restore column layout
        initialCols.value = JSON.parse(state.columns).columns;
        // restore filter definitions
        setTimeout(function () {
            toRaw(filter.value).filterDefinition = state.filterDefinition;
        });
        // restore sort state
        var view = flexGrid.value.collectionView;
        view.deferUpdate(function () {
            view.sortDescriptions.clear();
            for (var i = 0; i < state.sortDescriptions.length; i++) {
                var sortDesc = state.sortDescriptions[i];
                view.sortDescriptions.push(new wijmo.SortDescription(sortDesc.property, sortDesc.ascending));
            }
        });
    }
}
</script>

<style>
.wj-flexgrid {
  max-height: 250px;
  margin: 10px 0;
}
.wj-flexgrid .wj-cell {
  padding: 6px 8px;
}
body {
  margin-bottom: 20px;
}

.high-val {
  color: darkgreen;
  font-weight: bold;
}
.low-val {
  color: darkred;
  font-weight: bold;
}
</style>