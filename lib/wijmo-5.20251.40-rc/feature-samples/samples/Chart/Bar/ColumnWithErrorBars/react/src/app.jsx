import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjCharts from '@mescius/wijmo.chart';
import * as wiChartAnalytics from '@mescius/wijmo.react.chart.analytics';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart header="Average Temperature of Tokyo" bindingX="month" itemsSource={data} palette={wjCharts.Palettes.zen}>
        <wjChart.FlexChartLegend position="None"/>
        <wiChartAnalytics.FlexChartErrorBar binding="temperature" value={1} errorAmount="StandardError" errorBarStyle={{ stroke: 'darkred', strokeWidth: 3 }}/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
