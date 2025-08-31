import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalytics from '@mescius/wijmo.react.chart.analytics';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { data, palette } from './data';
function App() {
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} header="Logarithmic Axis" bindingX="x" chartType="Scatter" palette={palette}>
        <wjChart.FlexChartSeries binding="y"/>
        <wjChartAnalytics.FlexChartTrendLine name="Trendline" binding="y" sampleCount={100}/>
        <wjChart.FlexChartAxis wjProperty="axisX" logBase={10} minorTickMarks={'Outside'} minorUnit={1}/>
        <wjChartAnimate.FlexChartAnimation />
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
