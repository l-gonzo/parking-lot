import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './styles.css';
import { Aggregate, Globalize, httpRequest } from '@mescius/wijmo';
import { ChartElement, ChartType, FlexChart, Position } from '@mescius/wijmo.chart';
import { RangeSelector } from '@mescius/wijmo.chart.interaction';
import { AggregateSeries } from './AggregateSeries';
//
document.readyState === 'complete' ? init() : window.onload = init;
//
function init() {
    const palette = ['rgba(3,62,118,1)', 'rgba(135,192,72,1)', 'rgba(89,130,44,1)'];
    //
    // create the chart
    const theChart = new FlexChart('#theChart', {
        bindingX: 'date',
        legend: {
            position: 'Bottom'
        },
        chartType: ChartType.Line,
        legendToggle: true,
        series: [
            { binding: 'high', name: 'High' },
            { binding: 'low', name: 'Low' }
        ],
        tooltip: {
            content: function (ht) {
                if (!ht) {
                    return '';
                }
                else if (ht.x && ht.y) {
                    return '<b>Date:</b> ' + Globalize.formatDate(ht.x, 'MM-dd-yyyy') + '<br>' +
                        '<b>Value:</b> ' + ht.y.toFixed(2);
                }
            }
        },
        palette: palette,
        plotMargin: 'NaN 40 NaN 40' // top, right, bottom, left
    });
    //
    // create the chart with range selector
    var theChartSelector = new FlexChart('#theChartSelector', {
        bindingX: 'date',
        chartType: ChartType.Area,
        legend: {
            position: Position.None
        },
        axisX: {
            position: Position.None
        },
        axisY: {
            position: Position.None
        },
        tooltip: { content: '' },
        palette: palette,
        series: [
            { binding: 'close' }
        ],
        plotMargin: 'NaN 40 NaN 40' // top, right, bottom, left
    });
    //
    const aggSeries = new AggregateSeries();
    //
    const rangeSelector = new RangeSelector(theChartSelector, {
        seamless: true,
        rangeChanged: function (sender) {
            theChart.beginUpdate();
            theChart.axisX.min = sender.min;
            theChart.axisX.max = sender.max;
            if (aggSeries.autoGroupIntervals.length === 1) {
                aggSeries.autoGroupIntervals = ['WW', 'MM', 'YYYY'];
            }
            theChart.endUpdate();
        }
    });
    //
    httpRequest('data/data.json', {
        success: xhr => {
            let data = JSON.parse(xhr.responseText);
            data.forEach((v) => v.date = new Date(v.date));
            initChart(data);
            theChartSelector.itemsSource = data;
        }
    });
    //
    function initChart(data) {
        theChart.beginUpdate();
        theChart.itemsSource = data;
        theChart.axisX.min = data[0].date;
        theChart.axisX.max = data[data.length - 1].date;
        aggSeries.itemsSource = data;
        aggSeries.chartType = ChartType.Column;
        aggSeries.binding = 'close';
        aggSeries.bindingX = 'date';
        aggSeries.name = 'Aggregate Avg';
        aggSeries.groupAggregate = Aggregate.Avg;
        aggSeries.autoGroupIntervals = ["YYYY"];
        aggSeries.autoInterval = true;
        aggSeries.itemFormatter = (engine, hitTestInfo, defaultFormat) => {
            let ht = hitTestInfo;
            if (ht.chartElement == ChartElement.SeriesSymbol) {
                let s = ht.series, len = s.getValues(0).length, vLen = s._values.length, c = ht.chart, ax = c.axisX, dx = c._dataInfo.dx * vLen / len, pt = ht.point, y = c.axisY.convert(c.axisY.actualMin), x = Math.abs(ax.convert(dx) - ax.convert(0));
                //
                engine.drawRect(pt.x - x / 2, pt.y, x, y - pt.y, null, s.symbolStyle);
            }
        };
        theChart.series.push(aggSeries);
        theChart.endUpdate();
    }
}
