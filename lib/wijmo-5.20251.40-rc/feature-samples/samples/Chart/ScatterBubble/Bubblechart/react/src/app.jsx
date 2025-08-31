import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import './app.css';
import { data } from './data';
function App() {
    const chartRef = useRef(null);
    const initChart = useEvent((sender) => {
        sender.tooltip.content = customTooltip;
        chartRef.current = sender;
    });
    const customTooltip = useEvent((ht) => {
        let item = ht.item;
        return `<b>${item.country}</b>:<table className="chart-tip">` +
            `<tr><td>Sales</td><td>${wijmo.Globalize.format(item.sales, 'c0')}</td></tr>` +
            `<tr><td>Expenses</td><td>${wijmo.Globalize.format(item.expenses, 'c0')}</td></tr>` +
            `<tr><td>Downloads</td><td>${wijmo.Globalize.format(item.downloads, 'n0')}</td></tr>` +
            `</table>`;
    });
    return (<div className="container-fluid">
      <wjChart.FlexChart chartType="Bubble" bindingX="sales" itemsSource={data} initialized={initChart}>
        <wjChart.FlexChartAxis wjProperty="axisY" title="Expenses" min={0}/>
        <wjChart.FlexChartAxis wjProperty="axisY" title="Expenses" min={0} axisLine={true}/>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartSeries binding="expenses,downloads"/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
