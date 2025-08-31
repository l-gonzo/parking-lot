import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import * as wjCore from '@mescius/wijmo';
import * as wjcChart from '@mescius/wijmo.chart';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartInteraction from '@mescius/wijmo.react.chart.interaction';
import './app.css';
import { data } from './data';
function App() {
    const [isViewInitialized] = useState(false);
    const [palette] = useState(['#88bde6', 'blue', 'red']);
    const [props] = useState(['MeanPressure', 'Precipitation']);
    const chart1Ref = useRef(null);
    const chart2Ref = useRef(null);
    const chart3Ref = useRef(null);
    const ptRef = useRef(new wjCore.Point());
    const initChart1 = (flex) => {
        chart1Ref.current = flex;
        createMarker(flex);
    };
    const initChart2 = (flex) => {
        chart2Ref.current = flex;
        createMarker(flex);
    };
    const initChart3 = (flex) => {
        chart3Ref.current = flex;
        createMarker(flex);
    };
    const initChart = (chart) => {
        chart.tooltip.content = null; // disable tooltips
    };
    const createMarker = (chart) => {
        let marker = new wjcChart.LineMarker(chart, {
            lines: 'Both',
            interaction: 'Move',
            content: () => {
                return getMarkercontent(new wjCore.Point(ptRef.current.x, NaN));
            }
        });
        marker.positionChanged.addHandler((marker, point) => {
            ptRef.current = point;
            changeMarker(chart, marker);
        });
        chart.tooltip.content = null; // disable tooltips
        chart.rendered.addHandler(function () {
            chart.hostElement.querySelector('.wj-chart-linemarker').style.display = 'none';
        });
    };
    const rangeChanged = (flex) => {
        update(flex.min, flex.max);
    };
    const update = (min, max) => {
        [chart1Ref.current, chart2Ref.current, chart3Ref.current].forEach(function (chart) {
            chart.axisX.min = min;
            chart.axisX.max = max;
            chart.invalidate();
        });
    };
    const changeMarker = (curChart, marker) => {
        let curHost = curChart.hostElement, vline = curHost.querySelector('.wj-chart-linemarker-vline');
        [chart1Ref.current, chart2Ref.current, chart3Ref.current].forEach(chart => {
            if (chart) {
                var ele = chart.hostElement.querySelector('.wj-chart-linemarker');
                if (chart === curChart) {
                    ele.style.display = 'block';
                }
                else {
                    ele.style.display = 'none';
                }
            }
        });
        vline.style.height = 326 + 'px';
    };
    const getMarkercontent = (pt) => {
        if (!chart1Ref.current || !chart1Ref.current.itemsSource) {
            return;
        }
        let props = ['MeanPressure', 'Precipitation'];
        var chart = chart1Ref.current, ht = chart.series[0].hitTest(pt), item = chart.itemsSource[ht.pointIndex], content = '', len = props.length;
        if (!item) {
            return;
        }
        for (var i = 0; i < chart.series.length; i++) {
            var series = chart.series[i];
            // find series lines to get its color
            var polyline = series.hostElement.querySelector('polyline');
            // add series info to the marker content
            if (ht.x && ht.y !== null) {
                if (i == 0) {
                    content += wjCore.Globalize.formatDate(ht.x, 'dd-MMM');
                }
                content += '<div style="color:' + polyline.getAttribute('stroke') + '">' + series.name + ' = ' + item[series.name].toFixed() + '</div>';
            }
        }
        for (var i = 0; i < len; i++) {
            content += '<div>' + props[i] + ' = ' + item[props[i]].toFixed() + '</div>';
        }
        return content;
    };
    return (<div className="container-fluid">
      <div className="form-group">
        {/* chart1 */}
        <wjChart.FlexChart style={{ height: '150px' }} plotMargin={"NaN 30 2 110"} itemsSource={data} palette={palette} chartType="Line" initialized={initChart1}>
          <wjChart.FlexChartAxis wjProperty="axisX" position="Top" format="MMM-dd" labelAngle={90}/>
          <wjChart.FlexChartSeries bindingX="Date" binding="MeanTemp" name="MeanTemp"/>
          <wjChart.FlexChartSeries bindingX="Date" binding="MinTemp" name="MinTemp"/>
          <wjChart.FlexChartSeries bindingX="Date" binding="MaxTemp" name="MaxTemp"/>
          <wjChart.FlexChartLegend position="Left"/>
        </wjChart.FlexChart>
        {/* chart2 */}
        <wjChart.FlexChart id="chart2" style={{ height: '120px' }} plotMargin={"0 30 0 110"} itemsSource={data} chartType="Area" initialized={initChart2}>
          <wjChart.FlexChartAxis wjProperty="axisX" labels={false} axisLine={false} format="MMM-dd" labelAngle={90}/>
          <wjChart.FlexChartAxis wjProperty="axisY" title="MeanPressure"/>
          <wjChart.FlexChartSeries bindingX="Date" binding="MeanTemp" name="MeanTemp"/>
          <wjChart.FlexChartLegend position="None"/>
        </wjChart.FlexChart>
        {/* chart3 */}
        <wjChart.FlexChart id="chart3" style={{ height: '120px' }} plotMargin={"0 30 NaN 110"} itemsSource={data} chartType="Column" initialized={initChart3}>
          <wjChart.FlexChartAxis wjProperty="axisX" labels={false} axisLine={false} format="MMM-dd" labelAngle={90}/>
          <wjChart.FlexChartAxis wjProperty="axisY" title="Precipitation"/>
          <wjChart.FlexChartSeries bindingX="Date" binding="Precipitation" name="Precipitation"/>
          <wjChart.FlexChartLegend position="None"/>
        </wjChart.FlexChart>
        {/* chart4 */}
        <wjChart.FlexChart id="chart4" style={{ height: '100px' }} plotMargin={"0 30 NaN 110"} itemsSource={data} chartType="Line" initialized={initChart}>
          <wjChart.FlexChartAxis wjProperty="axisX" format="MMM-dd" labelAngle={45}/>
          <wjChart.FlexChartAxis wjProperty="axisY" labels={false} majorGrid={false}/>
          <wjChart.FlexChartSeries bindingX="Date" binding="MeanTemp" name="MeanTemp"/>
          <wjChart.FlexChartLegend position="None"/>
          <wjChartInteraction.FlexChartRangeSelector seamless={true} rangeChanged={rangeChanged}/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
