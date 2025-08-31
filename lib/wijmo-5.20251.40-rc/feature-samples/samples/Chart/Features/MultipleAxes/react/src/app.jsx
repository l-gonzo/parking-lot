import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const serRef = useRef(null);
    const axisYRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        serRef.current = flex.series[2];
        setTimeout(() => {
            axisYRef.current = serRef.current.axisY;
        }, 350);
    });
    const saChange = (sa) => {
        serRef.current.axisY = sa.target.checked ? axisYRef.current : null;
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="secondaryAxis">Secondary Y Axis</label>
        <input id="secondaryAxis" type="checkbox" defaultChecked onClick={saChange}/>
        <wjChart.FlexChart bindingX="country" initialized={initializeChart} itemsSource={data} palette={palette}>
          <wjChart.FlexChartSeries binding="sales" name="Sales"/>
          <wjChart.FlexChartSeries binding="expenses" name="Expenses"/>
          <wjChart.FlexChartSeries binding="downloads" name="Downloads" chartType="LineSymbols">
            <wjChart.FlexChartAxis wjProperty="axisY" position="Right" title="Downloads (k)" format="n0," min={0} axisLine={true}/>
          </wjChart.FlexChartSeries>
          <wjChart.FlexChartAxis wjProperty="axisY" format="n0," title="Sales/Expenses (US$ k)" axisLine={true}/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
