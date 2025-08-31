<template>
    <main class="container-fluid">
        <div>
            <input type="checkbox" v-model="cbShowIncludeSelection" />
            <label>Show include selection option in value filter</label>
        </div>
        <div v-html="logText" class="log"></div>
        <!-- the grid -->
        <wj-flex-grid :itemsSource="data" :sortingColumn="sortingColumn" :sortedColumn="sortedColumn">
            <wj-flex-grid-filter :showIncludeSelection="cbShowIncludeSelection" />
        </wj-flex-grid>
    </main>
</template>

<script setup>
import { ref } from "vue";

const data = ref(getData());
const cbShowIncludeSelection=ref(false);
const logText = ref("");

function getData() {
    // create some random data
    let countries = "US,Germany,UK,Japan,Italy,Greece".split(","),
        data = [];
    for (let i = 0; i < 200; i++) {
        data.push({
            id: i,
            country: countries[i % countries.length],
            downloads: Math.round(Math.random() * 20000),
            sales: Math.random() * 10000,
            expenses: Math.random() * 5000,
        });
    }
    return data;
}

function sortingColumn(s,e) {
    let col = s.columns[e.col];
    logText.value = "";
    logText.value = 'SortingColumn event fired on ' + col.header + ' column';
}

function sortedColumn(s,e) {
    let col = s.columns[e.col];
    logText.value = logText.value + '<br>SortedColumn event fired on ' + col.header + ' column';
}
</script>

<style>
.wj-flexgrid {
    max-height: 250px;
    margin: 10px 0;
}

.log {
  font-style: italic;
  margin-bottom: 10px;
}

body {
    margin-bottom: 20px;
}

/* show images on filtered columns */
.custom-icons .wj-glyph-filter {
    background-image: url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAABKUlEQVQ4ja2QP0vDQBiHf/cndzQhJKGGK6HQHFnsII4h4GfQqas4+zGcXDs5dNRPYj+EoFt316CDPZcrhNY0Mb0HnuV43+e4AxxhjKF1XU+bZ3MANwOdH9wghHgAYIZod/8OKqWWRVHc9VEptWwNJklyBeCbUrrRWs8Wi4U4ptZ6RindAPiyu4cEQXALYMsYM57nHZUxZgBs7U47vu/3/ks72wlhjL10xRhjz31iAICqqkac83VbjHO+rqpq1DsIAGEYjoUQH1JK01QI8R6G4fhfsR15nk+SJLlomuf5ZFAMANI0fcTec+3ZacEoilZRFK2cBQGcW90EpZT3ToJKqWtCyCcA43ne28lBAMiy7ExK+UQI+XES3BHH8aWU8tVZ0ELKspx2jznkF5WQhrjMdSwdAAAAAElFTkSuQmCC");
    background-repeat: no-repeat;
    background-position: bottom right;
    margin-top: 2px;
    width: 20px;
    height: 20px;
    border: none;
}

.custom-icons .wj-glyph-filter:after {
    display: none;
}

/* make active filter images 25% larger */
.custom-icons .wj-filter-on .wj-glyph-filter {
    transform: scale(1.25);
}

/* change the color of the filter glyphs */
.custom-colors .wj-glyph-filter {
    color: red;
    font-size: 125%;
}
</style>