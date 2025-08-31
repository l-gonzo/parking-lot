import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjCharts from '@mescius/wijmo.chart';
import * as wjChartInteraction from '@mescius/wijmo.react.chart.interaction';
import { AggregateSeries } from './aggregate-series';
import './app.css';
import { data, palette } from './data';
function App() {
    const [groupAggregate, setGroupAggregate] = useState('Sum');
    const seriesRef = useRef(null);
    const chartRef = useRef(null);
    const onMenuItemClick = useEvent((sender) => {
        setGroupAggregate(sender.selectedValue);
        seriesRef.current.groupAggregate = sender.selectedValue;
    });
    const onChartInitialized = useEvent((sender) => {
        sender.tooltip.content = getTooltipContent;
        chartRef.current = sender;
        seriesRef.current = new AggregateSeries();
        chartRef.current.beginUpdate();
        seriesRef.current.itemsSource = data;
        seriesRef.current.chartType = wjCharts.ChartType.LineSymbols;
        seriesRef.current.binding = 'close';
        seriesRef.current.bindingX = 'date';
        seriesRef.current.groupAggregate = groupAggregate;
        seriesRef.current.autoGroupIntervals = ['DD', 'WW', 'MM', 'YYYY'];
        seriesRef.current.autoInterval = true;
        chartRef.current.series.push(seriesRef.current);
        chartRef.current.endUpdate();
    });
    const rangeChanged = useEvent((sender) => {
        chartRef.current.axisX.min = sender.min;
        chartRef.current.axisX.max = sender.max;
    });
    const getTooltipContent = (ht) => {
        return (ht && ht.x && ht.y)
            ? `<b>Date:</b> ${wijmo.Globalize.formatDate(new Date(ht.x), 'MM-dd-yyyy')}<br><b>Value:</b> ${ht.y.toFixed(2)}`
            : '';
    };
    return (<div className="container-fluid">
      <div id="options">
        <wjInput.Menu header='Aggregate' value={groupAggregate} itemClicked={onMenuItemClick}>
          <wjInput.MenuItem value="None">None</wjInput.MenuItem>
          <wjInput.MenuItem value="Sum">Sum</wjInput.MenuItem>
          <wjInput.MenuItem value="Cnt">Count</wjInput.MenuItem>
          <wjInput.MenuItem value="Avg">Average</wjInput.MenuItem>
          <wjInput.MenuItem value="Max">Max</wjInput.MenuItem>
          <wjInput.MenuItem value="Min">Min</wjInput.MenuItem>
          <wjInput.MenuItem value="Rng">Range</wjInput.MenuItem>
          <wjInput.MenuItem value="Std">Std</wjInput.MenuItem>
          <wjInput.MenuItem value="StdPop">StdPop</wjInput.MenuItem>
          <wjInput.MenuItem value="Var">Var</wjInput.MenuItem>
          <wjInput.MenuItem value="VarPop">VarPop</wjInput.MenuItem>
        </wjInput.Menu>
      </div>

      <wjChart.FlexChart itemsSource={data} bindingX="date" chartType="LineSymbols" plotMargin="NaN 60 NaN 60" palette={palette} initialized={onChartInitialized}>
        <wjChart.FlexChartLegend position="None"/>
      </wjChart.FlexChart>

      <wjChart.FlexChart className="chart-selector" itemsSource={data} bindingX="date" chartType="Area" tooltipContent="" palette={palette}>
        <wjChart.FlexChartLegend position="None"/>
        <wjChart.FlexChartAxis wjProperty="axisX" position="None"/>
        <wjChart.FlexChartAxis wjProperty="axisY" position="None"/>
        <wjChart.FlexChartSeries binding="close"/>
        <wjChartInteraction.FlexChartRangeSelector seamless={true} rangeChanged={rangeChanged}/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
