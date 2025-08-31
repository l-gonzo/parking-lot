import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import { PlotArea } from '@mescius/wijmo.chart';
import { data, palette } from './data';
function App() {
    const [plot, setPlot] = useState(null);
    const initializeChart = useEvent((flex) => {
        let p = new PlotArea();
        p.row = flex.plotAreas.length;
        p.name = 'quantities';
        p.height = '*';
        flex.plotAreas.push(p);
        setPlot(p);
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <wjChart.FlexChart itemsSource={data} header="Sales, Expenses, and Downloads" bindingX="country" palette={palette} initialized={initializeChart}>
          <wjChart.FlexChartSeries binding="sales" name="Sales"/>
          <wjChart.FlexChartSeries binding="expenses" name="Expenses"/>
          <wjChart.FlexChartSeries binding="downloads" name="Downloads" chartType="LineSymbols">
            <wjChart.FlexChartAxis wjProperty="axisY" position="Left" plotArea={plot}/>
          </wjChart.FlexChartSeries>
          <wjChart.FlexChartPlotArea row={0} name="amounts" height="2*"/>
          <wjChart.FlexChartPlotArea row={1} name="spacer" height={25}/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
