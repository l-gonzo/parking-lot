import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    const customFormatter = useEvent((engine, ht, defaultRenderer) => {
        if (ht.x < 0) {
            engine.stroke = 'red';
            engine.fill = 'rgba(255,0,0,0.7)';
        }
        defaultRenderer();
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart chartType="Scatter" itemFormatter={customFormatter}>
        <wjChart.FlexChartAxis wjProperty="axisY" axisLine={true}/>
        <wjChart.FlexChartAxis wjProperty="axisX" axisLine={true}/>
        <wjChart.FlexChartSeries name="Series" itemsSource={data} bindingX="x" binding="y"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
