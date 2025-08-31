import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as chart from '@mescius/wijmo.chart';
import './app.css';
import { data } from './data';
function App() {
    const itemFormatter = useEvent((engine, ht, defaultFormat) => {
        let binding = 'downloads';
        //
        // check that this is the right series/element
        if (ht.series.binding == binding && ht.pointIndex > 0 &&
            ht.chartElement == chart.ChartElement.SeriesSymbol) {
            //
            // get current and previous values
            let chart = ht.series.chart, items = chart.collectionView.items, valNow = items[ht.pointIndex][binding], valPrev = items[ht.pointIndex - 1][binding];
            //
            // add line if value is increasing
            if (valNow > valPrev) {
                let pt1 = chart.dataToPoint(ht.pointIndex, valNow), pt2 = chart.dataToPoint(ht.pointIndex - 1, valPrev);
                //
                engine.drawLine(pt1.x, pt1.y, pt2.x, pt2.y, null, {
                    stroke: 'gold',
                    strokeWidth: 6
                });
            }
        }
        //
        // render element as usual
        defaultFormat();
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} bindingX="country" itemFormatter={itemFormatter}>
        <wjChart.FlexChartSeries binding="sales" name="Sales"/>
        <wjChart.FlexChartSeries binding="expenses" name="Expenses"/>
        <wjChart.FlexChartSeries binding="downloads" name="Downloads" chartType="Line"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
