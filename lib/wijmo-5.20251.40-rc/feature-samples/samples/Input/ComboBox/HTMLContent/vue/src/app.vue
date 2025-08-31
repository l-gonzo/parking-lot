<template>
    <main class="container-fluid">
        <p>
            This ComboBox uses a <b>wj-item-template</b> component to customize the display
            of the items in the drop-down list.
        </p>
        <wj-combo-box :displayMemberPath="'name'" :headerPath="'name'" :itemsSource="data">
            <wj-item-template v-slot="ctx">
                <!--
                    ctx.item - item in itemsSource of ListBox control
                    ctx.itemIndex - index of item in itemsSource of ListBox control
                    ctx.control - ListBox controll
                -->
                <div class="item">
                    <h1>{{ ctx.item.name }}</h1>
                    <b>{{ ctx.item.city }}</b> ({{ ctx.item.state }})<br />
                    {{ ctx.item.address }}<br />
                    Phone: <b>{{ ctx.item.phone }}</b><br />
                    Fax: <b>{{ ctx.item.fax }}</b><br />
                    Website: 
                    <span
                        class="link-text"
                        :data-url="ctx.item.site"
                        @click="handleClick"
                    >
                        {{ ctx.item.site }}
                    </span><br />
                </div>
            </wj-item-template>

        </wj-combo-box>
    </main>
</template>

<script setup>
import * as wijmo from "@mescius/wijmo";
import { getData } from "./data";
import { ref } from "vue";

const data = ref(getData());
function handleClick(event) {
  const target = event.currentTarget;
  const link = target.dataset.url
  if (link) {
    window.open(link, '_blank')
  }
}
</script>

<style>
body {
    margin-bottom: 24pt;
}

.item {
    margin: 8px;
    font-size: 80%;
}

.wj-listbox-item h1 {
    font-size: 12pt;
    font-weight: bold;
    margin: 4px -8px;
}
.link-text {
  color: #5575B7;
  cursor: pointer;
}
.link-text:focus {
  outline: 2px solid #23527c;
  outline-offset: 2px;
}
.link-text:hover {
  color: #23527c;
  text-decoration: underline;
}
</style>