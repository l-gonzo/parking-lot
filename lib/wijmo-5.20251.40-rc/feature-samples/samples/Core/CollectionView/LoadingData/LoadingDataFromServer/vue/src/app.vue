<template>
    <div class="container-fluid">
        <ul>
            <li v-for="item in data.items" :key="item.CategoryID">
                {{ item.CategoryID }} <b>{{ item.CategoryName }}</b> {{ item.Description }}
            </li>
        </ul>
    </div>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { ref } from "vue";

const data = ref(new wijmo.CollectionView([]));

wijmo.httpRequest(
    "https://services.odata.org/Northwind/Northwind.svc/Categories",
    {
        data: {
            '$format': 'json',
            '$select': 'CategoryID,CategoryName,Description'
        },
        success: xhr => {
            data.value.sourceCollection = JSON.parse(xhr.responseText).value;
        }
    }
);
</script>
