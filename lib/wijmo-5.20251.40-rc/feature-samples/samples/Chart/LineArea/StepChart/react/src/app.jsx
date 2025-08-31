import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as Chart from '@mescius/wijmo.react.chart';
import * as Input from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
const chartTypeSource = ['Step', 'StepSymbols', 'StepArea'];
const stepPositionSource = ['Start', 'Center', 'End'];
function App() {
    const [chartType, setChartType] = useState('Step');
    const [stepPosition, setStepPosition] = useState('center');
    const chartTypeChanged = useEvent((combo) => {
        setChartType(combo.text);
    });
    const stepPositionChanged = useEvent((combo) => {
        setStepPosition(combo.text.toLowerCase());
    });
    return (<div className="container-fluid">
      <div>
        <label>Chart Type: </label>
        <Input.ComboBox itemsSource={chartTypeSource} textChanged={chartTypeChanged} text={chartType}/>
        <label>Step Position: </label>
        <Input.ComboBox itemsSource={stepPositionSource} textChanged={stepPositionChanged} text={stepPosition}/>
      </div>
      <div className="form-group">
      <Chart.FlexChart chartType={chartType} bindingX="month" itemsSource={data} options={{ step: { position: stepPosition } }}>
          <Chart.FlexChartAxis wjProperty="axisX" axisLine={false} majorTickMarks="None"/>
          <Chart.FlexChartAxis wjProperty="axisY" majorGrid={false}/>
          <Chart.FlexChartSeries binding="sms" name="SMS Totals"/>
          <Chart.FlexChartSeries binding="email" name="Email Totals"/>
          <Chart.FlexChartLegend position="Top"/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
