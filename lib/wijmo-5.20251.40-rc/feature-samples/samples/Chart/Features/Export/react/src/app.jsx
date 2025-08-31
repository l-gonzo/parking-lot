import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as Chart from '@mescius/wijmo.react.chart';
import '@mescius/wijmo.chart.render';
import './app.css';
import { getData } from './data';
const data1 = getData(50, 0, 3);
const data2 = getData(40, 100, 12);
const data3 = getData(30, -100, 24);
function App() {
    const [downloadsOnly, setDownloadsOnly] = useState(false);
    const [showLinesAndBorders, setShowLinesAndBorders] = useState(false);
    const theChartRef = useRef(null);
    const exportChart = (type) => {
        theChartRef.current.saveImageToFile('FlexChart.' + type);
    };
    const chartInitialized = useEvent((flex) => {
        theChartRef.current = flex;
    });
    const textChanged = (s) => {
        if (theChartRef.current) {
            theChartRef.current.dataLabel.position = s.text;
        }
    };
    const showLinesAndBordersChanged = () => {
        setShowLinesAndBorders(!showLinesAndBorders);
        if (theChartRef.current) {
            let dl = theChartRef.current.dataLabel;
            dl.connectingLine = dl.border = showLinesAndBorders;
        }
    };
    const downloadsOnlyChanged = () => {
        if (theChartRef.current) {
            setDownloadsOnly(!downloadsOnly);
            theChartRef.current.invalidate();
        }
    };
    return (<div className="container">
      <div className="form-group">
        <p>
          Save as:
          <button className="btn btn-default" onClick={() => exportChart("png")}>PNG</button>
          <button className="btn btn-default" onClick={() => exportChart("jpeg")}>JPEG</button>
          <button className="btn btn-default" onClick={() => exportChart("svg")}>SVG</button>
        </p>
        <div className="form-group">
          <Chart.FlexChart header="Phase II Test Results" chartType="Scatter" initialized={chartInitialized}>
            <Chart.FlexChartSeries name="Experiment 1" itemsSource={data1} bindingX="x" binding="y"/>
            <Chart.FlexChartSeries name="Experiment 2" itemsSource={data2} bindingX="x" binding="y"/>
            <Chart.FlexChartSeries name="Experiment 3" itemsSource={data3} bindingX="x" binding="y"/>
            <Chart.FlexChartAxis wjProperty="axisY" axisLine={true}/>
          </Chart.FlexChart>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
