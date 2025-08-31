import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalytics from '@mescius/wijmo.react.chart.analytics';
import './app.css';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart chartType="Scatter" bindingX="x" itemsSource={data}>
        <wjChart.FlexChartSeries name="Raw Data" binding="y"/>
        <wjChartAnalytics.FlexChartTrendLine name="TrendLine" binding="y" fitType="Polynomial" order={2} style={{ stroke: 'darkred', strokeWidth: 3 }}/>
        <wjChartAnalytics.FlexChartMovingAverage name="MovingAverage" binding="y" period={6} style={{ stroke: 'orange', strokeWidth: 3 }}/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
