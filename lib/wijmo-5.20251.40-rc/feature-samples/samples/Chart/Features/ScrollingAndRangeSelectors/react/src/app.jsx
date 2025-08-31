import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import { data } from './data';
import { AxisScrollbar } from './AxisScrollbar';
function App() {
    const initializeChart = useEvent((flex) => {
        let axisXScrollbar = new AxisScrollbar(flex.axisX, {
            minScale: 0.02
        });
        let axisYScrollbar = new AxisScrollbar(flex.axisY, {
            buttonsVisible: false,
            minScale: 0.05
        });
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <wjChart.FlexChart tooltipContent="" itemsSource={data} chartType="Line" bindingX="date" plotMargin={[NaN, NaN, NaN, 80]} initialized={initializeChart}>
          <wjChart.FlexChartAxis wjProperty="axisX" axisLine={false}/>
          <wjChart.FlexChartSeries name="Data" binding="yval"/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
