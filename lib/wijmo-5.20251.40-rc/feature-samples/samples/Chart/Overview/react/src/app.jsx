import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { Aggregate, Globalize, httpRequest } from '@mescius/wijmo';
import { FlexChart, FlexChartAxis, FlexChartLegend, FlexChartSeries } from '@mescius/wijmo.react.chart';
import { ChartType, Series } from '@mescius/wijmo.chart';
import { FlexChartRangeSelector } from '@mescius/wijmo.react.chart.interaction';
import './app.css';
import { AggregateSeries } from './AggregateSeries';
const palette = [
    'rgba(3,62,118,1)',
    'rgba(135,192,72,1)',
    'rgba(89,130,44,1)'
];
function App() {
    const [data, setData] = useState(null);
    const [aggSeries, setAggSeries] = useState(null);
    const theChartRef = useRef(null);
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
        //
        httpRequest('data/data.json', {
            success: xhr => {
                let data = JSON.parse(xhr.responseText);
                data.forEach((v) => v.date = new Date(v.date));
                setupChart(data);
            }
        });
    });
    const setupChart = useEvent((data) => {
        let series = new AggregateSeries();
        let theChart = theChartRef.current;
        let highSeries = new Series();
        let lowSeries = new Series();
        theChart.beginUpdate();
        series.itemsSource = data;
        series.chartType = ChartType.Column;
        series.binding = 'close';
        series.bindingX = 'date';
        series.name = 'Aggregate Avg';
        series.groupAggregate = Aggregate.Avg;
        series.autoGroupIntervals = ["YYYY"];
        series.autoInterval = true;
        series.itemFormatter = chartItemFormatter;
        setData(data);
        setAggSeries(series);
        theChart.axisX.min = data[0].date;
        theChart.axisX.max = data[data.length - 1].date;
        highSeries.binding = "high";
        highSeries.name = "High";
        lowSeries.binding = "low";
        lowSeries.name = "Low";
        // add serieses 
        theChart.series.push(highSeries);
        theChart.series.push(lowSeries);
        theChart.series.push(series);
        theChart.endUpdate();
    });
    const tooltip = useEvent((ht) => {
        if (!ht) {
            return '';
        }
        else if (ht.x && ht.y) {
            return '<b>Date:</b> ' + Globalize.formatDate(ht.x, 'MM-dd-yyyy') + '<br>' +
                '<b>Value:</b> ' + ht.y.toFixed(2);
        }
    });
    const rangeChanged = useEvent((sender) => {
        let theChart = theChartRef.current;
        theChart.beginUpdate();
        theChart.axisX.min = sender.min;
        theChart.axisX.max = sender.max;
        if (aggSeries.autoGroupIntervals.length === 1) {
            aggSeries.autoGroupIntervals = ['WW', 'MM', 'YYYY'];
        }
        theChart.endUpdate();
    });
    const chartItemFormatter = useEvent((engine, hitTestInfo) => {
        let ht = hitTestInfo;
        let s = ht.series, len = s.getValues(0).length, vLen = s._values.length, c = ht.chart, ax = c.axisX, dx = c._dataInfo.dx * vLen / len, pt = ht.point, y = c.axisY.convert(c.axisY.actualMin), x = Math.abs(ax.convert(dx) - ax.convert(0));
        engine.drawRect(pt.x - x / 2, pt.y, x, y - pt.y, null, s.symbolStyle /* ,'plotRect'*/);
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <FlexChart itemsSource={data} bindingX="date" chartType="Line" legendToggle={true} tooltipContent={tooltip} plotMargin="NaN 60 NaN 60" palette={palette} initialized={initializeChart}>
          <FlexChartLegend position="Bottom"/>
        </FlexChart>
        <FlexChart className="chart-selector" itemsSource={data} bindingX="date" chartType="Area" palette={palette} plotMargin="NaN 60 NaN 60">
          <FlexChartSeries tooltipContent="" binding="close"/>
          <FlexChartLegend position="None"/>
          <FlexChartAxis wjProperty="axisX" position="None"/>
          <FlexChartAxis wjProperty="axisY" position="None"/>
          <FlexChartRangeSelector seamless={true} rangeChanged={rangeChanged}></FlexChartRangeSelector>
        </FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
