<template>
    <div class="container-fluid">
        <table class="table table-condensed">
            <tbody>
                <tr>
                    <td>Country</td>
                    <td>
                        <wj-combo-box :items-source="view" display-member-path="country">
                        </wj-combo-box>
                    </td>
                </tr>
                <tr>
                    <td>Downloads</td>
                    <td>{{ formatData(view.currentItem.downloads, 'n0') }}</td>
                </tr>
                <tr>
                    <td>Sales</td>
                    <td>{{ formatData(view.currentItem.sales, 'c') }}</td>
                </tr>
                <tr>
                    <td>Expenses</td>
                    <td>{{ formatData(view.currentItem.expenses, 'c') }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const view = ref(new wjCore.CollectionView(getData(), { sortDescriptions: ["country"] }));

function formatData(value, fmt) {
    return wjCore.Globalize.format(value, fmt);
}
</script>

<style>
.table>tbody>tr>td {
    border: none;
}
</style>