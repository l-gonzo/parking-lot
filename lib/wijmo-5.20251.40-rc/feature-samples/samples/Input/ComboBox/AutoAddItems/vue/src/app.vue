<template>
    <main class="container-fluid">
        <h3>
            ComboBox</h3>
        <p>
            Type an item that is not on the list and move the focus to another
            control to add an item.</p>
        <wj-combo-box :itemsSource="countries" :isEditable="true" :lostFocus="lostFocus">
        </wj-combo-box>

        <h3>
            AutoComplete</h3>
        <p>
            Type an item that is not on the list and move the focus to another
            control to add an item.</p>
        <wj-auto-complete :itemsSource="countries" :lostFocus="lostFocus"></wj-auto-complete>

        <h3>
            Options</h3>
        <p>
            Here is the option list (it is updated as items are added to the list):</p>
        <wj-list-box :itemsSource="countries"></wj-list-box>
    </main>
</template>

<script setup>
import { ref } from "vue";

const countries = ref(new wijmo.ObservableArray(["US", "Germany", "UK", "Japan", "Italy", "Greece"]));

function lostFocus(sender) {
    let item = sender.text;
    if (item && countries.value.indexOf(item) < 0) {
        countries.value.push(item);
    }
}
</script>

<style>
.container-fluid .wj-listbox,
.container-fluid .wj-dropdown {
    width: 250px;
}
</style>