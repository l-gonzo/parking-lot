import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const itemFormatter = useEvent((_, label) => {
        if (label.val >= 10000000) {
            label.cls = 'high-value';
        }
        else if (label.val < 5000000) {
            label.cls = 'low-value';
        }
        return label;
    });
    return (<div className="container">
      <div className="form-group">
        <Chart.FlexChart header="Country GDP" bindingX="country" itemsSource={data} palette={palette}>
          <Chart.FlexChartAxis wjProperty="axisY" itemFormatter={itemFormatter}/>
          <Chart.FlexChartSeries name="2014" binding="2014"/>
          <Chart.FlexChartSeries name="2015" binding="2015"/>
          <Chart.FlexChartSeries name="2016" binding="2016"/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
