import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerGridFilter } from "@mescius/wijmo.vue2.grid.filter";
import { registerGridSearch } from "@mescius/wijmo.vue2.grid.search";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerGridFilter(app);
registerGridSearch(app);
app.mount('#app');