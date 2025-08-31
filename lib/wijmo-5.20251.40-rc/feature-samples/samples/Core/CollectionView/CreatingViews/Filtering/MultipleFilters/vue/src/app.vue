<template>
    <div class="container-fluid">
        <input class="form-control" placeholder="country filter" v-on:input="updateFilter($event)" />
        <p>
            Result ({{ itemCount | format('n0') }} items):
        </p>
        <wj-flex-grid :items-source="view" :alternating-row-step="0" headers-visibility="Column">
            <wj-flex-grid-filter></wj-flex-grid-filter>
        </wj-flex-grid>
    </div>
</template>

<script setup>
import { CollectionView, Globalize } from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const itemCount = ref(0);
const filterText = ref("");
const view = ref(null);

// create CollectionView, add country filter
view.value = new CollectionView(getData());
view.value.filters.push(item => {
    let text = filterText.value;
    return !text || item.country.toLowerCase().indexOf(text) > -1;
});
filterText.value = '';
itemCount.value = view.value.totalItemCount;

view.value.collectionChanged.addHandler(() => {
    itemCount.value = view.value.totalItemCount;
})

function updateFilter(e) {
    filterText.value = e.target.value.toLowerCase();
    view.value.refresh();
}

function format(fmt, val) {
    // wijmo.Globalize filter
    return Globalize.format(fmt, val);
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
}

.container-fluid>.form-control {
    max-width: 40em;
    margin-bottom: 1em;
}
</style>