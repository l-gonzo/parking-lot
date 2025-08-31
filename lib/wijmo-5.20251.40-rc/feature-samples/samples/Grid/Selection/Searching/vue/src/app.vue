<template>
    <main class="container-fluid">
        <wj-flex-grid :autoSearch="true" :isReadOnly="true" :selectionMode="'ListBox'" :itemsSource="data">
            <wj-flex-grid-column binding="name" header="Country" width="2*" />
            <wj-flex-grid-column binding="pop" header="Population (mi)" format="n0,," width="*" />
            <wj-flex-grid-column binding="gdp" header="GDP (US$mi/yr)" format="n0" width="*" />
            <wj-flex-grid-column binding="pci" header="Income (US$/yr/cap)" format="n0" width="*" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin-bottom: 12px;
}

.header {
    display: inline-block;
    width: 150px;
    text-align: right;
    font-weight: normal;
}
</style>