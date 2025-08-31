import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartInteraction from '@mescius/wijmo.react.chart.interaction';
import * as wjFinance from '@mescius/wijmo.react.chart.finance';
import './app.css';
import { data } from './data';
function App() {
    const theChartRef = useRef(null);
    const axisY1Ref = useRef(null);
    const axisY2Ref = useRef(null);
    const axisY3Ref = useRef(null);
    const rsChartRef = useRef(null);
    const selectorRef = useRef(null);
    const initChart = useEvent((chart) => {
        theChartRef.current = chart;
        let ser = chart.series[1];
        axisY1Ref.current = ser.axisY;
        ser = chart.series[2];
        axisY2Ref.current = ser.axisY;
        ser = chart.series[3];
        axisY3Ref.current = ser.axisY;
        setTimeout(() => {
            axisY1Ref.current.plotArea = chart.plotAreas[1];
            axisY2Ref.current.plotArea = chart.plotAreas[2];
            axisY3Ref.current.plotArea = chart.plotAreas[3];
        }, 500);
    });
    const initRSChart = useEvent((flex) => {
        rsChartRef.current = flex;
    });
    const initSelector = useEvent((sel) => {
        selectorRef.current = sel;
    });
    const tooltip = useEvent((ht) => {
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
    });
    const rsRendered = useEvent(() => {
        let rsChart = rsChartRef.current;
        let rs = selectorRef.current;
        // set range
        if (rs) {
            var range = findRange(rsChart.axisX.actualMin, rsChart.axisX.actualMax);
            rs.min = range.min;
            rs.max = range.max;
        }
    });
    const rangeChanged = useEvent((rs) => {
        if (selectorRef.current) {
            selectorRef.current = rs;
        }
        let theChart = theChartRef.current;
        // find visible y-range
        var yRange = findYRange(data, rs.min, rs.max);
        // update main chart's x & y range
        theChart.axisX.min = rs.min;
        theChart.axisX.max = rs.max;
        [theChart.axisY, axisY1Ref.current, axisY2Ref.current, axisY3Ref.current].forEach(axis => {
            axis.min = yRange.min;
            axis.max = yRange.max;
        });
        theChart.invalidate();
    });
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
        //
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
      <div className="form-group">
        <wjFinance.FinancialChart initialized={initChart} itemsSource={data} bindingX="date" chartType="ColumnVolume" tooltipContent={tooltip}>
          <wjFinance.FinancialChartSeries binding="close,volume" name="Column Volume" chartType="ColumnVolume">
          </wjFinance.FinancialChartSeries>
          <wjFinance.FinancialChartSeries binding="high,low,open,close,volume" name="Equi Volume" chartType="EquiVolume">
            <wjChart.FlexChartAxis wjProperty="axisY" position="Left"/>
          </wjFinance.FinancialChartSeries>
          <wjFinance.FinancialChartSeries binding="high,low,open,close,volume" name="Candle Volume" chartType="CandleVolume">
            <wjChart.FlexChartAxis wjProperty="axisY" position="Left"/>
          </wjFinance.FinancialChartSeries>
          <wjFinance.FinancialChartSeries binding="high,low,open,close,volume" name="Arms CandleVolume" chartType="ArmsCandleVolume">
            <wjChart.FlexChartAxis wjProperty="axisY" position="Left"/>
          </wjFinance.FinancialChartSeries>
          <wjChart.FlexChartLegend position="None"/>
          <wjChart.FlexChartPlotArea row={0} height={100}></wjChart.FlexChartPlotArea>
          <wjChart.FlexChartPlotArea row={1} height={100}></wjChart.FlexChartPlotArea>
          <wjChart.FlexChartPlotArea row={2} height={100}></wjChart.FlexChartPlotArea>
          <wjChart.FlexChartPlotArea row={3} height={100}></wjChart.FlexChartPlotArea>
        </wjFinance.FinancialChart>
        <wjFinance.FinancialChart initialized={initRSChart} id="rsChart" itemsSource={data} bindingX="date" chartType="ColumnVolume" tooltipContent="" rendered={rsRendered}>
          <wjFinance.FinancialChartSeries binding="close,volume" name="Box Inc" chartType="ColumnVolume">
          </wjFinance.FinancialChartSeries>
          <wjChart.FlexChartLegend position="None"/>
          <wjChart.FlexChartAxis wjProperty="axisX" labels={false}/>
          <wjChart.FlexChartAxis wjProperty="axisY" labels={false} majorGrid={false}/>
          <wjChartInteraction.FlexChartRangeSelector seamless={true} rangeChanged={rangeChanged} initialized={initSelector}/>
        </wjFinance.FinancialChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
