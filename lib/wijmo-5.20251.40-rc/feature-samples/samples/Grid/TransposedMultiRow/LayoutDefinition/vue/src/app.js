import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerInput } from "@mescius/wijmo.vue2.input";
import { registerGridMultirow } from "@mescius/wijmo.vue2.grid.multirow";
import { registerGridTransposedMultirow } from "@mescius/wijmo.vue2.grid.transposedmultirow";
import App from "./app.vue";

const app = createApp(App);
registerInput(app);
registerGridMultirow(app);
registerGridTransposedMultirow(app);
app.mount('#app');