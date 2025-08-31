import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <div className="form-group">
        <wjChart.FlexChart header="Country GDP" itemsSource={data} bindingX="country">
          <wjChart.FlexChartSeries binding="2014" name="2014" style={{ fill: 'green', stroke: 'darkgreen', strokeWidth: 1 }}/>
          <wjChart.FlexChartSeries binding="2015" name="2015" style={{ fill: 'red', stroke: 'darkred', strokeWidth: 1 }}/>
          <wjChart.FlexChartSeries binding="2016" name="2016" chartType="LineSymbols" style={{ stroke: 'orange', strokeWidth: 5 }} symbolStyle={{ fill: 'gold', stroke: 'gold' }}/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
