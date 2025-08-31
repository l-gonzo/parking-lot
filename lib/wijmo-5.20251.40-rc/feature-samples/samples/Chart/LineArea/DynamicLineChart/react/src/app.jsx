import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    const chartRef = useRef(null);
    const onChartInitialized = (sender) => {
        chartRef.current = sender;
        $_addPoints();
    };
    const $_addPoints = () => {
        // append new points, remove old points
        let arr = chartRef.current.collectionView.sourceCollection, pt = arr[arr.length - 1], y = Math.random() * 100;
        //
        arr.push({ x: pt.x + 1, y: y });
        arr.splice(0, 1);
        //
        // update chart
        chartRef.current.collectionView.refresh();
        //
        // and keep updating
        setTimeout(() => $_addPoints(), 1000);
    };
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} header="CPU Utilization" bindingX="x" chartType="Line" initialized={onChartInitialized}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartAxis wjProperty="axisX" position="None"/>
        <wjChart.FlexChartAxis wjProperty="axisY" title="Utilization(%)" min={0} max={100}/>
        <wjChart.FlexChartSeries binding="y"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
