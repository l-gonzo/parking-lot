/*
    data: any;
    chartData: any[];
    pieData: any[];
    bulletsData: any[];
    pieHeader: string;
    */
import "@mescius/wijmo.styles/wijmo.css";
import "bootstrap.css";
import { createApp } from "vue";
import { registerCore } from "@mescius/wijmo.vue2.core";
import { registerChart } from "@mescius/wijmo.vue2.chart";
import { registerGauge } from "@mescius/wijmo.vue2.gauge";
import App from "./app.vue";

const app = createApp(App);
registerCore(app);
registerChart(app);
registerGauge(app);
app.mount('#app');