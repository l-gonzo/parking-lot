import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { getData } from './data';
function App() {
    const [data, setData] = useState(getData());
    useEffect(() => {
        setInterval(() => {
            setData(getData());
        }, 1000);
    }, []);
    const chartRendering = useEvent((s, e) => {
        var xMin = s.axisX.actualMin.valueOf(), xMax = s.axisX.actualMax.valueOf(), yMin = s.axisY.actualMin, yMax = s.axisY.actualMax;
        if (isNaN(xMin) || isNaN(xMax) || isNaN(yMin) || isNaN(yMax)) {
            return;
        }
        drawAlarmZone(s, e.engine, xMin, 80, xMax, yMax, 'alarm-zone');
        drawAlarmZone(s, e.engine, xMin, 50, xMax, 80, 'warning-zone');
        drawAlarmZone(s, e.engine, xMin, yMin, xMax, 50, 'safe-zone');
    });
    const drawAlarmZone = (chart, engine, xMin, yMin, xMax, yMax, className) => {
        var pt1 = chart.dataToPoint(xMin, yMin);
        var pt2 = chart.dataToPoint(xMax, yMax);
        engine.drawRect(Math.min(pt1.x, pt2.x), Math.min(pt1.y, pt2.y), Math.abs(pt2.x - pt1.x), Math.abs(pt2.y - pt1.y), className);
    };
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} header="Device Temperature Monitor" chartType="Line" bindingX="x" rendering={chartRendering}>
        <wjChart.FlexChartLegend position='None'/>
        <wjChart.FlexChartSeries binding='y' name='Temperature'/>
        <wjChart.FlexChartAxis wjProperty="axisY" min={0} max={100} majorGrid={false} title="Temperature(°C)"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
