import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const chartInitialized = useEvent((sender) => {
        sender.dataLabel.content = "{item.count}";
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart bindingX="stage" itemsSource={data} options={{ funnel: { type: 'rectangle' } }} palette={palette} chartType="Funnel" initialized={chartInitialized}>
        <wjChart.FlexChartSeries binding="count" name="Sales Pipeline"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
