import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcChart from '@mescius/wijmo.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalysis from '@mescius/wijmo.react.chart.analytics';
import './app.css';
import { getData, comboData } from './data';
function App() {
    const [data, setData] = useState(getData());
    const [order, setOrder] = useState(2);
    const [trendlineMinX, setTrendlineMinX] = useState(0);
    const [trendlineMaxX, setTrendlineMaxX] = useState(0);
    const theChartRef = useRef(null);
    const eqEleRef = useRef(null);
    const orderIptRef = useRef(null);
    const trendLineRef = useRef(null);
    const comboRef = useRef(null);
    useEffect(() => {
        eqEleRef.current = document.querySelector('#equation');
        if (comboRef.current) {
            reset(comboRef.current.selectedValue);
        }
    }, []);
    const initializeInput = useEvent((flex) => {
        orderIptRef.current = flex;
    });
    const initializeCombo = useEvent((flex) => {
        comboRef.current = flex;
    });
    const initializeChart = useEvent((flex) => {
        theChartRef.current = flex;
        trendLineRef.current = flex.series[1];
        updateTrendLineRange();
    });
    const orderChanged = useEvent((s) => {
        if (s.value >= s.min && s.value <= s.max) {
            setOrder(s.value);
            updateTrendLineRange();
            showEquation();
        }
    });
    const showEquation = () => {
        if (eqEleRef.current) {
            eqEleRef.current.innerHTML = '';
            setTimeout(() => eqEleRef.current.innerHTML = trendLineRef.current.getEquation(), 100);
        }
    };
    const randomData = () => {
        setData(getData());
        updateTrendLineRange();
        showEquation();
    };
    const textChanged = useEvent((s) => {
        reset(s.text);
    });
    const updateTrendLineRange = () => {
        let chart = theChartRef.current;
        if (!chart)
            return;
        let data = chart.itemsSource;
        let xValues = data.map(item => item.x);
        let minX = Math.min(...xValues);
        let maxX = Math.max(...xValues);
        let range = maxX - minX;
        setTrendlineMinX(minX - (range * 0.1)); // 10% of range below minX
        setTrendlineMaxX(maxX + (range * 0.3)); // 30% of range above maxX
    };
    const reset = (text) => {
        let trendLine = trendLineRef.current;
        if (!trendLine) {
            return;
        }
        trendLine.name = text;
        if (text) { // show trendline
            trendLine.fitType = text;
            trendLine.visibility = wjcChart.SeriesVisibility.Visible;
        }
        else { // hide trendline
            trendLine.visibility = wjcChart.SeriesVisibility.Hidden;
        }
        switch (text) { // enable/disable order input
            case 'Polynomial':
            case 'Fourier':
                orderIptRef.current.isDisabled = false;
                break;
            default:
                orderIptRef.current.isDisabled = true;
                break;
        }
        updateTrendLineRange();
        showEquation();
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="fitType">Trendline Type: </label>
        <wjInput.ComboBox isRequired={false} placeholder="None" itemsSource={comboData} textChanged={textChanged} initialized={initializeCombo}/><br />
        <label htmlFor="order">Order: </label>
        <wjInput.InputNumber step={1} min={1} max={6} value={order} valueChanged={orderChanged} initialized={initializeInput}/>
        <br />
        <label>Equation: </label>
        <div id="equation" className="equation"></div><br />
        <label htmlFor="btnRandomize">Randomize Data</label>
        <button id="btnRandomize" className="btn btn-default" onClick={randomData}>
          Go
        </button>
        <wjChart.FlexChart itemsSource={data} chartType="Scatter" bindingX="x" initialized={initializeChart}>
          <wjChart.FlexChartAxis wjProperty="axisY" axisLine={true}/>
          <wjChart.FlexChartSeries name="Raw Data" binding="y"/>
          <wjChartAnalysis.FlexChartTrendLine binding="y" minX={trendlineMinX} maxX={trendlineMaxX} order={order} style={{ stroke: 'darkred', strokeWidth: 3 }} visibility={wjcChart.SeriesVisibility.Hidden}/>
        </wjChart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
