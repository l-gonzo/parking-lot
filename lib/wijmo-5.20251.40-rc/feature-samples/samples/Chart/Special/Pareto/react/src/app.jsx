import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const updateData = () => {
        data.deferUpdate(() => {
            data.items.forEach((item) => {
                item.sales += (Math.random() - .5) * .5 * item.sales;
            });
        });
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <button id="btnUpdate" className="btn btn-default" onClick={updateData}>Update</button>
      </div>
      <wjChart.FlexChart itemsSource={data} palette={palette} chartType="Column" binding="make">
        <wjChart.FlexChartAxis wjProperty="axisY" format="n0" title="Sales (thousands)" axisLine={true}/>
        <wjChart.FlexChartAxis wjProperty="axisX" labelAngle={-90}/>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries binding="sales" name="Sales (thousands)"/>
        <wjChart.FlexChartSeries binding="cumSales" name="Cumulative Sales" chartType="Line" style={{ 'stroke': 'orange', 'strokeWidth': 4 }}>
          <wjChart.FlexChartAxis wjProperty="axisY" position="Right" title="Cumulative Sales" format="p0" min={0} axisLine={true}/>
        </wjChart.FlexChartSeries>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
