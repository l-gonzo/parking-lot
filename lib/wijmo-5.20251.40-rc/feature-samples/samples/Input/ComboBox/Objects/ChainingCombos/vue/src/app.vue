<template>
    <main class="container-fluid">
        <wj-combo-box :displayMemberPath="'name'" :itemsSource="countries">
        </wj-combo-box>
        <wj-combo-box :displayMemberPath="'name'" :itemsSource="cities">
        </wj-combo-box>
    </main>
</template>

<script setup>
import { getCities, getCountries } from "./data";
import { ref } from "vue";

// create chained collection views
let citiesCv = new wijmo.CollectionView(getCities());
let countriesCv = new wijmo.CollectionView(getCountries(), {
    currentChanged: () => {
        citiesCv.refresh(); // refresh filter
    },
});
citiesCv.filter = (city) => {
    // define filter
    return city.country === countriesCv.currentItem.id;
};

const cities = ref(citiesCv);
const countries = ref(countriesCv);
</script>

<style>
body {
    margin-bottom: 24px;
}
</style>