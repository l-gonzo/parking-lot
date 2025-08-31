import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import * as Chart from '@mescius/wijmo.react.chart';
import * as Input from '@mescius/wijmo.react.input';
import './app.css';
import { data, palette } from './data';
let minD = data[data.length - 1].date, maxD = data[0].date;
function App() {
    const [minDate] = useState(data[data.length - 1].date);
    const [maxDate] = useState(data[0].date);
    const [min] = useState(new Date(minD.getFullYear(), minD.getMonth(), 1));
    const [max] = useState(new Date(maxD.getFullYear(), maxD.getMonth() + 1, 0));
    const theMonthRef = useRef(null);
    const theChartRef = useRef(null);
    const inputInitialized = (flex) => {
        theMonthRef.current = flex;
    };
    const chartInitialized = (flex) => {
        theChartRef.current = flex;
        dateChanged();
        // zoom with the mouse wheel
        flex.hostElement.addEventListener('wheel', (e) => {
            if (e.ctrlKey) {
                let center = theChartRef.current.pointToData(e.clientX, e.clientY);
                applyZoom(e.deltaY > 0 ? 1.1 : .9, center);
                e.preventDefault();
            }
        });
    };
    const dateChanged = () => {
        // reset the chart zoom
        applyZoom(null);
        //
        // apply filter to chart data
        theChartRef.current.collectionView.filter = (item) => {
            if (theMonthRef.current.value == null) {
                return true; // no filter
            }
            //
            return (item.date.getFullYear() == theMonthRef.current.value.getFullYear()) &&
                (item.date.getMonth() == theMonthRef.current.value.getMonth());
        };
    };
    const resetFilter = () => {
        theMonthRef.current.value = null;
    };
    const applyZoom = (factor, center) => {
        let chart = theChartRef.current;
        applyZoomAxis(chart.axisX, factor, center ? center.x : null);
        applyZoomAxis(chart.axisY, factor, center ? center.y : null);
    };
    const applyZoomAxis = (axis, factor, center) => {
        if (!factor) { // reset
            axis.min = axis.max = null;
        }
        else {
            let min = (axis.min != null ? axis.min : axis.actualMin).valueOf(), max = (axis.max != null ? axis.max : axis.actualMax).valueOf();
            //
            if (center == null) {
                center = (min + max) / 2;
            }
            //
            axis.min = center - (center - min) * factor;
            axis.max = center + (max - center) * factor;
        }
    };
    return (<div className="container">
      <div className="form-group">
        <p>
          <b>Filter: </b>
          <Input.InputDate placeholder="Select Month" selectionMode="Month" format="MMMM yyyy" isRequired={false} value={maxDate} min={min} max={max} initialized={inputInitialized} valueChanged={dateChanged}/>
          <button id="btnResetFilter" className="btn btn-default" onClick={resetFilter}>Reset</button>
        </p>
        <p>
          <b>Zoom: </b>
          <button id="btnZoomIn" className="btn btn-default" onClick={() => applyZoom(0.9)}>In</button>
          <button id="btnZoomOut" className="btn btn-default" onClick={() => applyZoom(1.1)}>Out</button>
          <button id="btnResetZoom" className="btn btn-default" onClick={() => applyZoom(null)}>Reset</button>
          <span>You can also zoom with ctrl+mouse wheel.</span>
        </p>
        <Chart.FlexChart chartType="Candlestick" bindingX="date" itemsSource={data} palette={palette} initialized={chartInitialized}>
          <Chart.FlexChartLegend position="None"/>
          <Chart.FlexChartSeries binding="high,low,open,close" name="Alphabet Inc">
          </Chart.FlexChartSeries>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
