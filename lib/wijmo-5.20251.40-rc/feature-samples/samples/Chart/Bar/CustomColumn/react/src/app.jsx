import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import { Position, Axis } from '@mescius/wijmo.chart';
import { ColumnSeries } from './ColumnSeries';
import { data, palette } from './data';
function App() {
    function initialized(chart, args) {
        let axisY2 = new Axis(Position.Right);
        axisY2.min = 0;
        axisY2.title = 'Precipitation (inch)';
        chart.series.push(new ColumnSeries({ binding: 't', name: 'Mean Temperature', width: 1, offset: 0.5 }));
        chart.series.push(new ColumnSeries({ binding: 't2023', name: '2023 Temperature', width: 0.6, offset: -0.3 }));
        chart.series.push(new ColumnSeries({ axisY: axisY2, binding: 'p', name: 'Mean Precipitation', width: 1, offset: 0.5 }));
        chart.series.push(new ColumnSeries({ axisY: axisY2, binding: 'p2023', name: '2023 Precipitation', width: 0.6, offset: -0.3 }));
    }
    return (<div className="container-fluid">
    <wjChart.FlexChart chartType="Column" bindingX="name" header='Average Climate Chart' itemsSource={data} palette={palette} initialized={initialized}>
      <wjChart.FlexChartLegend position="Bottom"/>
      <wjChart.FlexChartAxis wjProperty="axisY" title="Temperature (°F)"/>
      <wjChartAnimate.FlexChartAnimation />
    </wjChart.FlexChart>
  </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
