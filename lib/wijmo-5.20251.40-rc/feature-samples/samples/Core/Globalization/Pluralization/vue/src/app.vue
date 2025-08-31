<template>
  <div class="container-fluid">
    <wj-input-number :step="1" v-model="value"></wj-input-number>
    <p>{{ formatValue }}</p>
  </div>
</template>

<script setup>
import * as wjCore from "@mescius/wijmo";
import { ref, computed } from "vue";

const data = ref(
	JSON.stringify({
		count: "count",
		when: {
			0: "No items selected.",
			1: "A single item is selected.",
			2: "A pair is selected.",
			3: "A trio is selected.",
			4: "A quartet is selected.",
			other: "{count:n0} items are selected.",
		},
	}),
);
const value = ref(1);

const formatValue = computed(function () {
	return wijmo.format(data.value, {
		count: value.value
	});
});
</script>
