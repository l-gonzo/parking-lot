<template>
    <div class="container-fluid">

        <wj-group-panel style="display: block" :initialized="initializedPanel" :grid="grid"
            :placeholder="'Drag columns here to create groups'">
        </wj-group-panel>

        <wj-flex-grid :itemsSource="data" :initialized="initializedGrid">
        </wj-flex-grid>

        <wj-menu style="display: none" dropDownCssClass="ctx-menu" :initialized="initializedMenu"
            :itemClicked="itemClicked">
            <wj-menu-item>
                <span class='wj-glyph-down-right'></span> Expand All
            </wj-menu-item>
            <wj-menu-item>
                <span class='wj-glyph-right'></span> Collapse All
            </wj-menu-item>
            <wj-menu-separator />
            <wj-menu-item>
                <span class='wj-glyph-up'></span> Sort Ascending
            </wj-menu-item>
            <wj-menu-item>
                <span class='wj-glyph-down'></span> Sort Descending
            </wj-menu-item>
            <wj-menu-item>
                <span class='wj-glyph-circle'></span> Remove Sort
            </wj-menu-item>
            <wj-menu-separator />
            <wj-menu-item>
                <span>&times;</span> Remove Group
            </wj-menu-item>
        </wj-menu>
    </div>
</template>

<script setup>
import "@mescius/wijmo.touch";
import { CollectionView, PropertyGroupDescription, SortDescription } from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(
    new CollectionView(getData(), {
        groupDescriptions: ["country", "product"],
    }),
);
const grid = ref(null);
const groupIndex = ref(-1);
const menu = ref(null);

function initializedGrid(gridref) {
    grid.value = gridref;
}

function initializedPanel(panel) {
    panel.hostElement.addEventListener("contextmenu", (e) => {
        let groupDescription = panel.hitTest(e),
            cv = panel.collectionView;
        if (groupDescription) {
            groupIndex.value = cv.groupDescriptions.indexOf(groupDescription);
            menu.value.show(e);
        }
        e.preventDefault();
    });
}

function initializedMenu(menuref) {
    menu.value = menuref;
}

function itemClicked(menu) {
    let _grid = grid.value,
        cv = _grid.collectionView,
        _groupIndex = groupIndex.value;
    switch (menu.selectedIndex) {
        case 0: // expand all
            _grid.collapseGroupsToLevel(_groupIndex + 1);
            break;
        case 1: // collapse all
            _grid.collapseGroupsToLevel(_groupIndex);
            break;

        case 3: // sort asc
        case 4: // sort desc
        case 5: // no sort
            cv.deferUpdate(() => {
                cv.sortDescriptions.clear();
                if (menu.selectedIndex != 5) {
                    let binding = cv.groupDescriptions[_groupIndex].propertyName;
                    cv.sortDescriptions.push(new SortDescription(binding, menu.selectedIndex == 3));
                }
            });
            break;

        case 7: // remove group
            cv.groupDescriptions.removeAt(_groupIndex);
            break;
    }
}

function getData() {
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        products = "Phones,Computers,Cameras,Stereos".split(","),
        data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            product: products[i % products.length],
            downloads: Math.round(100 + Math.random() * 10000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin: 10px 0;
}

.wj-dropdown-panel.ctx-menu {
    background: rgb(221, 250, 255);
    padding: 1em;
}

.wj-dropdown-panel.ctx-menu span {
    margin-right: 0.5em;
    opacity: 0.5;
}

body {
    margin-bottom: 20px;
}
</style>