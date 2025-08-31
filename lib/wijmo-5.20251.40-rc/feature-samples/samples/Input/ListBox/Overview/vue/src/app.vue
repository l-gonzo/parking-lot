<template>
    <main class="container-fluid">
        <div class="row">
            <div class="col-xs-4">
                <wj-list-box :displayMemberPath="'country'" :itemsSource="data" :initialized="initListBox"
                    :selectedIndexChanged="indexChanged"></wj-list-box>
            </div>
            <div class="col-xs-8">
                <p v-if="theListBox.selectedItem">
                    <b>Selection:</b><br />
                    Index: <b>{{ index }}</b><br />
                    Country: <b>{{ theListBox.selectedItem.country }}</b><br />
                    GDP (US$M): <b>{{ formatNumber(theListBox.selectedItem.gdpm) }}</b><br />
                    Population: <b>{{ formatNumber(theListBox.selectedItem.popk * 1000) }}</b>
                </p>
            </div>
        </div>
    </main>
</template>

<script setup>
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
const theListBox = ref({});
const index = ref(0);

function initListBox(listBox) {
    theListBox.value = listBox;
}

function indexChanged(sender, e) {
    index.value = sender.selectedIndex;
}

function formatNumber(value) {
    return wijmo.Globalize.format(value, "n0");
}
</script>

<style>
.container-fluid .wj-listbox {
    max-height: 150px;
}

body {
    margin-bottom: 24pt;
}
</style>