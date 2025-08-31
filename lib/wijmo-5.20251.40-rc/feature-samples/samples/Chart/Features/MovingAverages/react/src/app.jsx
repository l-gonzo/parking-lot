import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalysis from '@mescius/wijmo.react.chart.analytics';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data, typeData } from './data';
function App() {
    const [type, setType] = useState('Simple');
    const [period, setPeriod] = useState(6);
    const typeChanged = useEvent((combo) => {
        setType(combo.text);
    });
    const periodChanged = useEvent((input) => {
        if (input.value < input.min || input.value > input.max) {
            return;
        }
        setPeriod(input.value);
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <label>MovingAverage Type: </label>
        <wjInput.ComboBox text={type} itemsSource={typeData} textChanged={typeChanged}/>
        <label>Period: </label>
        <wjInput.InputNumber value={period} step={1} min={2} max={20} valueChanged={periodChanged}/>
        <wjChart.FlexChart itemsSource={data} bindingX="date" chartType="Line">
          <wjChart.FlexChartAxis wjProperty="axisY" min={0}/>
          <wjChart.FlexChartSeries name="Sales" binding="sales"/>
          <wjChartAnalysis.FlexChartMovingAverage name="Moving Average" itemsSource={data} binding="sales" period={period} style={{ stroke: 'darkred', strokeWidth: 3 }} type={type}/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
