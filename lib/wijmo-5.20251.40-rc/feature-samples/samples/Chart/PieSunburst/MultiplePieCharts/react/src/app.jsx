import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as chart from '@mescius/wijmo.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const [chartsPerLine, setChartsPerLine] = useState(0);
    const pieChartRef = useRef(null);
    const initPie = useEvent((sender) => {
        pieChartRef.current = sender;
        sender.dataLabel.content = "{value}%";
        sender.dataLabel.position = "Inside";
    });
    const onValueChanged = useEvent((sender) => {
        setChartsPerLine(sender.value);
        if (pieChartRef.current && pieChartRef.current.dataLabel) {
            pieChartRef.current.dataLabel.position = sender.value == 1 ? chart.PieLabelPosition.None : chart.PieLabelPosition.Inside;
        }
    });
    return (<div className="container-fluid">
      <label htmlFor="chartsPerLine">Charts Per Line: </label>
      <wjInput.InputNumber id="chartsPerLine" value={chartsPerLine} valueChanged={onValueChanged} min={0} max={4} step={1} format="n0"/>
      <wjChart.FlexPie header="Market Share By Quarter 2017" bindingName="brand" binding="2017Q1,2017Q2,2017Q3,2017Q4" chartsPerLine={chartsPerLine} initialized={initPie} itemsSource={data} titles={['Q1', 'Q2', 'Q3', 'Q4']} palette={palette}>
        <wjChart.FlexPieDataLabel />
        <wjChart.FlexChartLegend position="Bottom"/>
      </wjChart.FlexPie>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
