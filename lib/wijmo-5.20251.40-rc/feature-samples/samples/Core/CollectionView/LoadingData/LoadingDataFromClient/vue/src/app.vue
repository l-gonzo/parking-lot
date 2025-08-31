<template>
    <div class="container-fluid">
        <ul>
            <li v-for="item in data.items" :key="item.id">
                <b>{{ item.country }}</b> sales: {{ formatData(item.sales, 'n*') }} (id: {{ item.id }})
            </li>
        </ul>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(
    new wijmo.CollectionView(getData(), {
        sortDescriptions: ["country"], // sort by country
    }),
);

function formatData(value, fmt) {
    return wijmo.Globalize.format(value, fmt);
}
</script>

