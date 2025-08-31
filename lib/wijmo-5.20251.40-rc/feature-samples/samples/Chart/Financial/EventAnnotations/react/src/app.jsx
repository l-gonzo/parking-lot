import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as Chart from '@mescius/wijmo.react.chart';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.chart';
import * as wjAnnotation from '@mescius/wijmo.chart.annotation';
import * as Interaction from '@mescius/wijmo.react.chart.interaction';
import * as Finance from '@mescius/wijmo.react.chart.finance';
import './app.css';
import { data, annotations } from './data';
function App() {
    const [isReady, setIsReady] = useState(false);
    const theChartRef = useRef(null);
    const rsChartRef = useRef(null);
    const selectorRef = useRef(null);
    const alRef = useRef(null);
    const tooltip = '<b>{date:MMM dd}</b><br/>' +
        '<table>' +
        '<tr><td>high</td><td>{high:c}</td><tr/>' +
        '<tr><td>low</td><td>{low:c}</td><tr/>' +
        '<tr><td>open</td><td>{open:c}</td><tr/>' +
        '<tr><td>close</td><td>{close:c}</td><tr/>' +
        '<tr><td>volume</td><td>{volume:c}</td><tr/>' +
        '</table>';
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
        alRef.current = new wjAnnotation.AnnotationLayer(flex, annotations);
    });
    const initializeRSChart = useEvent((flex) => {
        rsChartRef.current = flex;
    });
    const rsRender = useEvent(() => {
        let chart = rsChartRef.current;
        let rs = selectorRef.current;
        // set range
        if (rs) {
            var range = findRange(chart.axisX.actualMin, chart.axisX.actualMax);
            rs.min = range.min;
            rs.max = range.max;
        }
    });
    const renderFinancialChart = useEvent(() => {
        if (theChartRef.current && !isReady) {
            let volSeries = theChartRef.current.series[1];
            let volYAxis = new wjChart.Axis(0);
            volSeries.axisY = volYAxis;
            if (volSeries.getValues(0)) {
                volYAxis.max = Math.max.apply(null, volSeries.getValues(0)) * 8;
            }
            setIsReady(true);
        }
    });
    const rangeChanged = useEvent((rs) => {
        if (!selectorRef.current) {
            selectorRef.current = rs;
        }
        let chart = theChartRef.current;
        // update main chart's x & y range
        chart.axisX.min = rs.min;
        chart.axisX.max = rs.max;
        let yRange = findYRange(data, rs.min, rs.max);
        chart.axisY.min = yRange.min;
        chart.axisY.max = yRange.max;
        chart.invalidate();
    });
    // helper method to calculate (upper) percentage of total range
    // the default will show the top 20% of the available range
    const findRange = useEvent((min, max, percent) => {
        var pctToShow = wjCore.isNumber(percent) && 0 < percent && percent < 1 ? percent : 0.2, range = {
            min: NaN,
            max: NaN
        };
        if (wjCore.isDate(min) && wjCore.isDate(max)) {
            range.max = max.valueOf();
            range.min = (max.valueOf() - min.valueOf()) * (1 - pctToShow) + min.valueOf();
        }
        else if (wjCore.isNumber(min) && wjCore.isNumber(max)) {
            range.max = max;
            range.min = (max - min) * (1 - pctToShow) + min;
        }
        return range;
    });
    // assumes High, Low, Open, Close, and Volume data
    // also assumes category axis
    const findYRange = useEvent((data, xmin, xmax) => {
        var item, i, ymin = null, ymax = null;
        for (i = 0; i < data.length; i++) {
            item = data[i];
            let v = item.date.valueOf();
            if (xmin > v || v > xmax) {
                continue;
            }
            if (ymax === null || item.close > ymax) {
                ymax = item.close;
            }
            if (ymin === null || item.close < ymin) {
                ymin = item.close;
            }
        }
        return {
            min: ymin,
            max: ymax
        };
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <Finance.FinancialChart itemsSource={data} bindingX="date" chartType="Candlestick" tooltipContent={tooltip} rendered={renderFinancialChart} initialized={initializeChart}>
          <Finance.FinancialChartSeries binding="high,low,open,close" name="HLOC"/>
          <Finance.FinancialChartSeries binding="volume" name="Volume" chartType="Column"/>
          <Chart.FlexChartLegend position="None"/>
          <Chart.FlexChartAxis wjProperty="axisX" axisLine={false} format="MM/dd/yy"/>
          <Chart.FlexChartAxis wjProperty="axisY" position="Right"/>
        </Finance.FinancialChart>
        <Finance.FinancialChart id="rsChart" itemsSource={data} bindingX="date" chartType="Area" tooltipContent="" rendered={rsRender} initialized={initializeRSChart}>
          <Chart.FlexChartLegend position="None"/>
          <Chart.FlexChartAxis wjProperty="axisX" labels={false}/>
          <Chart.FlexChartAxis wjProperty="axisY" labels={false} majorGrid={false}/>
          <Finance.FinancialChartSeries binding="close" name="Box Inc"/>
          <Interaction.FlexChartRangeSelector seamless={true} rangeChanged={rangeChanged}/>
        </Finance.FinancialChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
