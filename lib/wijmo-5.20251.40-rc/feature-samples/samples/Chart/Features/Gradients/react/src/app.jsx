import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    const chartInitialized = (flex) => {
        flex.series[0].style = { fill: 'l(0, 0, 0, 1)#ff0000-#ff0000:1:0.5', stroke: 'darkred', strokeWidth: 1 };
        flex.series[1].style = { fill: 'l(0, 0, 0, 1)#00b050-#00b050:1:0.5', stroke: 'darkgreen', strokeWidth: 1 };
        flex.invalidate();
    };
    return (<div className="container">
      <div className="form-group">
        <Chart.FlexChart chartType="Area" stacking="Stacked" bindingX="country" itemsSource={data} initialized={chartInitialized}>
          <Chart.FlexChartSeries binding="expenses" name="Expenses"/>
          <Chart.FlexChartSeries binding="sales" name="Sales"/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
