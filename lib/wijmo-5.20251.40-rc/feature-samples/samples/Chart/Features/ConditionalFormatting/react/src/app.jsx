import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    const itemFormatter = useEvent((engine, hitTestInfo, defaultRenderer) => {
        var ht = hitTestInfo;
        if (ht.x < 0) {
            engine.stroke = 'red';
            engine.fill = 'rgba(255,0,0,0.7)';
        }
        defaultRenderer();
    });
    return (<div className="container">
      <div className="form-group">
        <Chart.FlexChart chartType="Scatter" itemFormatter={itemFormatter}>
          <Chart.FlexChartAxis wjProperty="axisY" axisLine={true}/>
          <Chart.FlexChartSeries name="Series" bindingX="x" binding="y" itemsSource={data}/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
