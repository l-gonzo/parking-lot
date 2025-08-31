<template>
    <div class="container-fluid">
        <label>
            <input type="radio" name="sort" value="" checked="true" />
            No Sort
        </label>
        <label>
            <input type="radio" name="sort" value="country" />
            Sort by Country
        </label>
        <label>
            <input type="radio" name="sort" value="country,sales" />
            Sort by Country and Sales
        </label>
        <label>
            <input type="radio" name="sort" value="country,sales,downloads" />
            Sort by Country, Sales, and Downloads
        </label>

        <p>
            Result:
        </p>
        <wj-flex-grid :items-source="view" :show-sort="true" :allow-sorting="false" :alternating-row-step="0"
            headers-visibility="Column">
        </wj-flex-grid>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { ref, onMounted } from "vue";

const view = ref(new wijmo.CollectionView(getData()));

onMounted(function () {
    document.addEventListener("change", (e) => {
        // remove the old sort
        view.value.sortDescriptions.clear();
        //
        // add the new sorts
        e.target.value.split(",").forEach((prop) => {
            // Sort country in ascending order, other in descending order
            view.value.sortDescriptions.push(new wijmo.SortDescription(prop, prop === "country"));
        });
    });
});
</script>

<style>
.container-fluid .wj-flexgrid {
    max-height: 250px;
}

label {
    width: 100%
}
</style>