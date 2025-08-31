import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import { format, Rect, Tooltip } from '@mescius/wijmo';
import { ChartElement } from '@mescius/wijmo.chart';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const theChartRef = useRef(null);
    const chartInitialized = (flex) => {
        theChartRef.current = flex;
        theChartRef.current.tooltip.content = null;
        // use tooltip to show hit-test information
        let tt = new Tooltip(), tip = '';
        //
        theChartRef.current.hostElement.addEventListener('mousemove', (e) => {
            // build tooltip text
            let ht = theChartRef.current.hitTest(e), elem = ht.chartElement, series = (ht.series && [1, 2, 3].indexOf(elem) < 0) ? ht.series : null, index = (ht.pointIndex != null && series) ? ht.pointIndex : null, newTip = format('chartElement: <b>{elem}</b><br/>series: <b>{series}</b><br/>pointIndex: <b>{index}</b>', {
                elem: ChartElement[elem],
                series: series ? series.name : 'none',
                index: index != null ? index : 'none'
            });
            //
            // update tooltip
            if (newTip != tip) {
                tip = newTip;
                tt.show(e.target, tip, new Rect(e.clientX, e.clientY, 0, 0));
            }
        });
        //
        theChartRef.current.hostElement.addEventListener('mouseleave', (e) => {
            tt.hide();
            tip = '';
        });
    };
    return (<div className="container">
      <div className="form-group">
        <Chart.FlexChart tooltipContent="" header="Header" footer="Footer" chartType="LineSymbols" bindingX="country" palette={palette} itemsSource={data} initialized={chartInitialized}>
          <Chart.FlexChartDataLabel content="{value:n0}" position="Top" offset={5}/>
          <Chart.FlexChartSeries binding="sales" name="Sales"/>
          <Chart.FlexChartSeries binding="expenses" name="Expenses"/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
