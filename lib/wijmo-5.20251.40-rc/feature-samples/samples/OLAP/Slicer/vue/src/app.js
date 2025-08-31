import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
// support drag/drop on touch devices
import { registerOlap } from "@mescius/wijmo.vue2.olap";
import App from "./app.vue";

const app = createApp(App);
// support drag/drop on touch devices
registerOlap(app);
app.mount('#app');