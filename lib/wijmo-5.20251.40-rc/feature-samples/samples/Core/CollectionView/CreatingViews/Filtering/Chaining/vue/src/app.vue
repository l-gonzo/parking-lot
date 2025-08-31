<template>
    <div class="container-fluid">
        <div class="form-group row">
            <div class="col-md-2">
                <input class="form-control" placeholder="country filter" v-on:input="updateFilter($event)" />
            </div>
        </div>

        <p>
            Result ({{ view2.items.length }} items):
        </p>

        <wj-flex-grid :items-source="view2" :alternating-row-step=0 headers-visibility="Column">
            <wj-flex-grid-filter></wj-flex-grid-filter>
        </wj-flex-grid>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const view2 = ref(null);
const view = ref(null);

view.value = new wjCore.CollectionView(getData());
view2.value = new wjCore.CollectionView(view.value.items);

function updateFilter(e) {
    // update first CollectionView's filter
    view.value.filter = (item) => {
        return e.srcElement.value ? item.country.toLowerCase().indexOf(e.srcElement.value.toLowerCase()) > -1 : true;
    };
    //
    // update second collection view's sourceCollection
    view2.value.sourceCollection = view.value.items;
}
</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 250px;
}

label {
    width: 100%
}
</style>