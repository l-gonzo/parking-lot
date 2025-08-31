import "bootstrap.css";
import { createApp } from "vue";
import { registerBarcodeComposite } from "@mescius/wijmo.vue2.barcode.composite";
import App from "./app.vue";

const app = createApp(App);
registerBarcodeComposite(app);
app.mount('#app');