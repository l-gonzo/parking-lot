<template>
    <div class="container-fluid">
        <div class="row">
            <div class="col-xs-4">
                <wj-multi-select placeholder="Devices" displayMemberPath="item.name" checkedMemberPath="checked"
                    :checkedItemsChanged='onCheckedItemsChanged' :itemsSource="data" />
            </div>
            <div class="col-xs-8">
                <p>
                    <b>Checked Items:</b>
                </p>
                <p v-if="checkedItems.length > 0">
                    {{ getCheckedItems(checkedItems) }}
                </p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData().map((item) => ({ item: item, checked: false })));
const checkedItems = ref([]);

function onCheckedItemsChanged(s) {
    checkedItems.value = s.checkedItems;
}

function getCheckedItems(ctrl) {
    let items = ctrl.map((checkableItem) => checkableItem.item);
    return JSON.stringify(items);
}
</script>

<style>
body {
    margin-bottom: 24pt;
}
</style>