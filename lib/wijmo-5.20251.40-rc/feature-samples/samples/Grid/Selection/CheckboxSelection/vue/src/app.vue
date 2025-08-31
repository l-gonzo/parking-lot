<template>
    <main class="container-fluid">
        <label>
            Grouped Data
            <input type="checkbox" :checked="grouped" @click="setGroups($event.target.checked)" />
        </label>
        <label>
            Header Column
            <input type="checkbox" :checked="headers" @click="setHeaders($event.target.checked)" />
        </label>
        <p>
            There are now <b>{{ selectedItems.length }}</b> items selected.
        </p>

        <wj-flex-grid :deferResizing="true" :showMarquee="true" :alternatingRowStep="0" :itemsSource="view"
            :initialized="initGrid">
            <wj-flex-grid-column binding="id" header="ID" :isReadOnly="true" />
            <wj-flex-grid-column binding="country" header="Country" />
            <wj-flex-grid-column binding="product" header="Product" />
            <wj-flex-grid-column binding="discount" header="Discount" format="p0" />
            <wj-flex-grid-column binding="downloads" header="Downloads" />
            <wj-flex-grid-column binding="sales" header="Sales" />
            <wj-flex-grid-column binding="expenses" header="Expenses" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { FlexGrid, HeadersVisibility } from "@mescius/wijmo.grid";
import { Selector } from "@mescius/wijmo.grid.selector";
import { CollectionView, PropertyGroupDescription } from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const view = ref(new CollectionView(getData(30)));
const grouped = ref(true);
const headers = ref(true);
const selectedItems = ref([]);

let selector;
const initGrid = (grid) => {
    setGroups(true);
    selector = new Selector(grid, {
        itemChecked: () => {
            selectedItems.value = grid.rows.filter(r => r.isSelected);
        },
    });
};

const setGroups = (groupsOn) => {
    const groups = view.value.groupDescriptions;
    groups.clear();
    if (groupsOn) {
        groups.push(
            new PropertyGroupDescription('country'),
            new PropertyGroupDescription('product')
        );
    }
    grouped.value = groupsOn;
};

const setHeaders = (headersOn) => {
    const theGrid = selector.column.grid;
    theGrid.headersVisibility = headersOn ? HeadersVisibility.All : HeadersVisibility.Column;
    selector.column = headersOn ? theGrid.rowHeaders.columns[0] : theGrid.columns[0];
    headers.value = headersOn;
};
</script>

<style>
/* fixed grid height */
.wj-flexgrid {
    height: 350px;
}

/* some extra cell padding */
.wj-flexgrid .wj-cell {
    padding: 8px;
}

/* some space after the labels */
label {
    margin-right: 4em;
}
</style>