import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerOlap } from "@mescius/wijmo.vue2.olap";
import App from "./app.vue";

const app = createApp(App);
registerOlap(app);
app.mount('#app');