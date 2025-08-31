import { createApp } from "vue";
import { registerGrid } from "@mescius/wijmo.vue2.grid";
import { registerGridGrouppanel } from "@mescius/wijmo.vue2.grid.grouppanel";
import { registerGridFilter } from "@mescius/wijmo.vue2.grid.filter";
import { registerGridSearch } from "@mescius/wijmo.vue2.grid.search";
import { registerInput } from "@mescius/wijmo.vue2.input";
import App from "./app.vue";

const app = createApp(App);
registerGrid(app);
registerGridGrouppanel(app);
registerGridFilter(app);
registerGridSearch(app);
registerInput(app);
app.mount('#app');