<template>
    <div class="container-fluid">
        <wj-tab-panel>
            <wj-tab v-for="(tab, index) in tabsInfo" :key="index">
                <a>{{ tab.header }}</a>
                <div>
                    <wj-flex-grid :isReadOnly="true" :itemsSource="tab.data">
                    </wj-flex-grid>
                </div>
            </wj-tab>
        </wj-tab-panel>
    </div>
</template>

<script setup>
import * as wjOdata from "@mescius/wijmo.odata";
import { ref, onMounted } from "vue";

const tabsInfo = ref([]);

onMounted(function () {
    const headers = "Employees,Categories,Products,Customers".split(",");
    const url = "https://services.odata.org/Northwind/Northwind.svc/";
    tabsInfo.value = [];
    headers.forEach((header) => {
        tabsInfo.value.push({
            header: header,
            data: new wjOdata.ODataCollectionView(url, header, { sortOnServer: false }),
        });
    });
});
</script>

<style>
.wj-tabpanes {
    padding: 12px 0;
}
</style>