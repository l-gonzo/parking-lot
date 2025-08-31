import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalytics from '@mescius/wijmo.react.chart.analytics';
import './app.css';
function App() {
    const [max, setMax] = useState(2 * Math.PI);
    const yFunc = useEvent((x) => {
        return Math.sin(4 * x) * Math.cos(3 * x);
    });
    const paramXFunc = useEvent((t) => {
        return 10 * Math.cos(5 * t);
    });
    const paramYFunc = useEvent((t) => {
        return Math.sin(6 * t);
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart>
        <wjChartAnalytics.FlexChartYFunctionSeries name="y = f(x)" min={-10} max={10} sampleCount={300} func={yFunc}>
        </wjChartAnalytics.FlexChartYFunctionSeries>
        <wjChartAnalytics.FlexChartParametricFunctionSeries name="x = f(t); y = g(t)" min={0} max={max} sampleCount={1000} xFunc={paramXFunc} yFunc={paramYFunc}>
        </wjChartAnalytics.FlexChartParametricFunctionSeries>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
