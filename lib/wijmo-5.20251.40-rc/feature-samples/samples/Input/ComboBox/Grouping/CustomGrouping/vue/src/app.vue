<template>
    <main class="container-fluid">
        <label>
            Show Groups
            <input type="checkbox" checked="checked" @change="onValueChanged">
        </label>

        <div class="row">
            <div class="col-xs-6">
                <h4>
                    ComboBox
                </h4>
                <wj-combo-box :showGroups="showGroups" :itemsSource="data" :selectedIndex=1>
                </wj-combo-box>
            </div>
            <div class="col-xs-6">
                <h4>
                    ListBox
                </h4>
                <wj-list-box :showGroups="showGroups" :itemsSource="data" :selectedIndex=1>
                </wj-list-box>
            </div>
        </div>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref, onMounted } from "vue";

const showGroups = ref(true);
const data = ref(null);

onMounted(function () {
    // create GroupDescription to group by initial
    let gdInitial = new wijmo.GroupDescription();
    gdInitial.groupNameFromItem = (item) => item[0];
    // get grouped CollectionView
    data.value = new wijmo.CollectionView(getData(), {
        sortDescriptions: [""],
        groupDescriptions: [gdInitial],
        currentItem: null,
    });
});

function onValueChanged(e) {
    showGroups.value = e.target.checked;
}
</script>

<style>
.container-fluid .wj-listbox {
    height: 200px;
    display: block;
}

.container-fluid .wj-listbox .wj-listbox-item {
    line-height: 2em;
}

.container-fluid .wj-listbox .wj-listbox-item.wj-header {
    opacity: 1;
    position: sticky;
    top: 0;
    font-size: 125%;
}

label {
    margin: 0 24px;
}

body {
    margin-bottom: 40pt;
}
</style>