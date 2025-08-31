<template>
    <div class="container-fluid">
        <wj-flex-grid :itemsSource="data">
            <wj-flex-grid-filter></wj-flex-grid-filter>
        </wj-flex-grid>
    </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { getData } from "./data";
import * as gridFilter from "@mescius/wijmo.grid.filter";
import { ref, onMounted } from "vue";

const data = ref(getData());
onMounted(function () {
    // customize grid filter conditions
    let filter = wjCore.culture.FlexGridFilter,
        Operator = gridFilter.Operator;

    filter.stringOperators = [
        { name: "(not set)", op: null },
        { name: "Same", op: Operator.EQ },
        { name: "Different", op: Operator.NE },
        { name: "Bigger", op: Operator.GT },
        { name: "Smaller", op: Operator.LT }
    ];

    filter.numberOperators = [
        { name: "(not set)", Operator: null },
        { name: "Same", op: Operator.EQ },
        { name: "Different", op: Operator.NE },
        { name: "Bigger", op: Operator.GT },
        { name: "Smaller", op: Operator.LT }
    ];

    filter.dateOperators = [
        { name: "(not set)", op: null },
        { name: "Same", op: Operator.EQ },
        { name: "Earlier", op: Operator.LT },
        { name: "Later", op: Operator.GT }
    ];

    filter.booleanOperators = [
        { name: "(not set)", op: null },
        { name: "Is", op: Operator.EQ },
        { name: "Isn't", op: Operator.NE }
    ];
})
</script>

<style>
body {
    margin-bottom: 24px;
}

.container-fluid .wj-flexgrid {
    max-height: 300px;
}
</style>