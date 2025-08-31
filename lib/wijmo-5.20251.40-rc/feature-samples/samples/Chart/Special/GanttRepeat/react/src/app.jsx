import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import { data } from './data';
function App() {
    const chartInitialized = useEvent((sender) => {
        sender.tooltip.content = getTooltipContent;
    });
    const getTooltipContent = useEvent((ht) => {
        var str = wijmo.format('<b>{name}</b>:<br/>{start:d} - {end:d}', {
            name: ht.item.name,
            start: ht.item.start,
            end: ht.item.end
        });
        return str;
    });
    // replace item index with item name in Y axis
    const formatter = useEvent((engine, label) => {
        for (let i = 0; i < data.length; i++) {
            let item = data[i];
            if (item.index == label.val) {
                label.text = item.name;
                break;
            }
        }
        return label;
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart itemsSource={data} chartType="Bar" bindingX="index" plotMargin="auto auto auto 180" initialized={chartInitialized}>
        <wjChart.FlexChartSeries binding="start,end"/>
        <wjChart.FlexChartAxis wjProperty="axisY" majorGrid={false} minorGrid={true} reversed={true} itemFormatter={formatter}/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
