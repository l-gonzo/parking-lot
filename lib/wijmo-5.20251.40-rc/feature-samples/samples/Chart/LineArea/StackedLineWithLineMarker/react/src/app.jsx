import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnimate from '@mescius/wijmo.react.chart.animation';
import * as wjcChart from '@mescius/wijmo.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const [showMarker, setShowMarker] = useState(false);
    const onChartInitialized = useEvent((sender) => {
        var lm = new wjcChart.LineMarker(sender, {
            isVisible: false,
            lines: 'Both',
            interaction: 'Move',
            content: (ht) => {
                if (ht.item) {
                    let s = `<b>Poplations(in millions)</b></br>Year: ${ht.item.year}`;
                    for (let key in ht.item) {
                        if (key !== 'year') {
                            s += `</br> ${key}: ${ht.item[key]}`;
                        }
                    }
                    return s;
                }
                else {
                    return 'No items here...';
                }
            }
        });
        sender.hostElement.addEventListener('mouseenter', () => { lm.isVisible = true; });
        sender.hostElement.addEventListener('mouseleave', () => { lm.isVisible = false; });
    });
    const getMarkerContent = useEvent((ht) => {
        if (ht.item) {
            let s = `<b>Poplations(in millions)</b></br>Year: ${ht.item.year}`;
            for (let key in ht.item) {
                if (key !== 'year') {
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
      <wjChart.FlexChart itemsSource={data} tooltipContent="" bindingX="year" palette={palette} chartType="LineSymbols" stacking="Stacked" initialized={onChartInitialized}>
  <wjChart.FlexChartLegend position="Bottom"/>
  <wjChart.FlexChartAxis wjProperty="axisY" title="Populations (in millions)"/>
  <wjChart.FlexChartSeries binding="africa" name="Africa"/>
  <wjChart.FlexChartSeries binding="asia" name="Asia"/>
  <wjChart.FlexChartSeries binding="europe" name="Europe"/>
  <wjChart.FlexChartSeries binding="southAmerica" name="South America"/>
  <wjChart.FlexChartSeries binding="northAmerica" name="North America"/>
  <wjChartAnimate.FlexChartAnimation />
    </wjChart.FlexChart>

    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
