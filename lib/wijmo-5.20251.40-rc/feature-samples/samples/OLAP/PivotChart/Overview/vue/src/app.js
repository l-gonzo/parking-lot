import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerOlap } from "@mescius/wijmo.vue2.olap";
import { registerInput } from "@mescius/wijmo.vue2.input";
import App from "./app.vue";

const app = createApp(App);
registerOlap(app);
registerInput(app);
app.mount('#app');