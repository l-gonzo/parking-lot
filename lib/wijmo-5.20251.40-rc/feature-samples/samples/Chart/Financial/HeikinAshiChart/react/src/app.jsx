import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartInteraction from '@mescius/wijmo.react.chart.interaction';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjFinance from '@mescius/wijmo.react.chart.finance';
import './app.css';
import { getData, getSymbols } from './data';
function App() {
    const [data, setData] = useState(null);
    const [symbols, setSymbols] = useState(getSymbols());
    const selectedSymbol = useRef('box');
    const theChartRef = useRef(null);
    const selectorChartRef = useRef(null);
    const selectorRef = useRef(null);
    useEffect(() => {
        setDataSource();
    }, []);
    const initializeChart = (flex) => {
        theChartRef.current = flex;
    };
    const initializeSChart = (flex) => {
        selectorChartRef.current = flex;
    };
    const selectedSymbolChanged = (e) => {
        selectedSymbol.current = e.selectedValue;
        setDataSource();
    };
    const selectorChartRendered = () => {
        let rs = selectorRef.current.control, rsChart = selectorChartRef.current;
        // set range
        if (rs) {
            var range = findRange(rsChart.axisX.actualMin, rsChart.axisX.actualMax);
            rs.min = range.min;
            rs.max = range.max;
        }
    };
    const tooltip = (ht) => {
        var date = ht.item && ht.item.date ? ht.item.date : null, content = '';
        if (wjCore.isDate(date)) {
            date = wjCore.Globalize.formatDate(date, 'MM/dd/yy');
        }
        if (ht && ht.item) {
            content =
                '<b>' + ht.name + '</b><br/>' +
                    'Date: ' + date + '<br/>' +
                    'Open: ' + wjCore.Globalize.format(ht.item.open, 'n2') + '<br/>' +
                    'High: ' + wjCore.Globalize.format(ht.item.high, 'n2') + '<br/>' +
                    'Low: ' + wjCore.Globalize.format(ht.item.low, 'n2') + '<br/>' +
                    'Close: ' + wjCore.Globalize.format(ht.item.close, 'n2') + '<br/>' +
                    'Volume: ' + wjCore.Globalize.format(ht.item.volume, 'n0');
        }
        return content;
    };
    const rangeChanged = (selector) => {
        if (!selector) {
            selector = selector;
        }
        // find visible y-range
        let rs = selector, theChart = theChartRef.current;
        let yRange = findYRange(data, rs.min, rs.max);
        // update main chart's x & y range
        theChart.axisX.min = rs.min;
        theChart.axisX.max = rs.max;
        theChart.axisY.min = yRange.min;
        theChart.axisY.max = yRange.max;
        theChart.invalidate();
    };
    const setDataSource = () => {
        setData(getData(selectedSymbol.current));
    };
    // helper method to calculate (upper) percentage of total range
    // the default will show the top 20% of the available range
    const findRange = (min, max, percent) => {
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
    };
    // assumes High, Low, Open, Close, and Volume data
    // also assumes category axis
    const findYRange = (data, xmin, xmax) => {
        var item, i, ymin = null, ymax = null;
        for (i = 0; i < data.length; i++) {
            item = data[i];
            if (xmin > i || i > xmax) {
                continue;
            }
            if (ymax === null || item.high > ymax) {
                ymax = item.high;
            }
            if (ymin === null || item.low < ymin) {
                ymin = item.low;
            }
        }
        return {
            min: ymin,
            max: ymax
        };
    };
    return (<div className="container-fluid">
      {/* Symbol */}
      <label>Symbol</label>
      <wjInput.ComboBox itemsSource={symbols} displayMemberPath="name" selectedValuePath="symbol" selectedValue={selectedSymbol.current} selectedIndexChanged={selectedSymbolChanged}/>
      {/* FinancialChart */}
      <wjFinance.FinancialChart itemsSource={data} bindingX="date" chartType="HeikinAshi" tooltipContent={tooltip} initialized={initializeChart}>
        <wjFinance.FinancialChartSeries binding="high,low,open,close" name={selectedSymbol.current}></wjFinance.FinancialChartSeries>
        <wjChart.FlexChartLegend position="None"/>
      </wjFinance.FinancialChart>
      {/* Range Selector */}
      <wjFinance.FinancialChart itemsSource={data} bindingX="date" chartType="HeikinAshi" style={{ height: '200px' }} tooltipContent="" rendered={selectorChartRendered} initialized={initializeSChart}>
        <wjChart.FlexChartAxis wjProperty="axisY" labels={false}/>
        <wjChart.FlexChartLegend position="None"/>
        <wjFinance.FinancialChartSeries binding="high,low,open,close"></wjFinance.FinancialChartSeries>
        <wjChartInteraction.FlexChartRangeSelector ref={selectorRef} seamless={true} rangeChanged={rangeChanged}></wjChartInteraction.FlexChartRangeSelector>
      </wjFinance.FinancialChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
