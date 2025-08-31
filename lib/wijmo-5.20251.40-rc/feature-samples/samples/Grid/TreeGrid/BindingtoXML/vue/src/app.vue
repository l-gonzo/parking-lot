<template>
  <main class="container-fluid">
    <wj-flex-grid :items-source="data" headers-visibility="Column" child-items-path="products" :tree-indent="25">
      <wj-flex-grid-column binding="name" header="Name" width="3*"></wj-flex-grid-column>
      <wj-flex-grid-column binding="id" header="ID" data-type="String" width="*"></wj-flex-grid-column>
      <wj-flex-grid-column binding="price" header="Unit Price" format="n2" data-type="Number"
        width="*"></wj-flex-grid-column>
    </wj-flex-grid>
  </main>
</template>

<script setup>
import { getProductsByCategory } from "./data";
import { ref } from "vue";

const data = ref(getProductsByCategory());
</script>

<style>
.wj-flexgrid {
  height: 300px;
}

.wj-flexgrid .wj-group:not(.wj-state-selected):not(.wj-state-multi-selected) {
  background: white;
  color: #444;
  border-bottom: none;
}
</style>