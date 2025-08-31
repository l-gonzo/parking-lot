import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    const [lmVisible, setLmVisible] = useState(false);
    const initializeChart = useEvent((flex) => {
        // show the marker when the mouse is over the chart
        flex.addEventListener(flex.hostElement, 'mouseenter', () => {
            setLmVisible(true);
        });
        flex.addEventListener(flex.hostElement, 'mouseleave', () => {
            setLmVisible(false);
        });
    });
    const markerContent = useEvent((ht) => {
        if (ht.item) {
            let s = `<b>Date</b>: ${wjCore.Globalize.formatDate(ht.item.date, 'yyyy-MM-dd')}`;
            for (let key in ht.item) {
                if (key !== 'date') {
                    s += `</br> ${key}: ${ht.item[key]}`;
                }
            }
            return s;
        }
        else {
            return 'No items here...';
        }
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} bindingX="date" chartType="HighLowOpenClose" tooltipContent="" initialized={initializeChart}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries binding="high,low,open,close" name="Box Inc"/>
        <wjChart.FlexChartLineMarker lines="Both" interaction="Move" isVisible={lmVisible} content={markerContent}/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
