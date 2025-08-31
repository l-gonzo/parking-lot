import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { addClass, toggleClass } from '@mescius/wijmo';
import * as Chart from '@mescius/wijmo.react.chart';
import './app.css';
import { data, palette } from './data';
function App() {
    const [state, setState] = useState({
        customGridlines: true,
        customUnits: true,
        xMajor: true,
        xMinor: true,
        yMajor: true,
        yMinor: true,
        xMajorUnit: 7,
        xMinorUnit: 1,
        yMajorUnit: 20,
        yMinorUnit: 5,
    });
    const theChartRef = useRef(null);
    const chartInitialized = (flex) => {
        theChartRef.current = flex;
        addClass(theChartRef.current.hostElement, 'custom-gridlines');
    };
    const customGridlinesChanged = () => {
        let customGridlines = !state.customGridlines;
        toggleClass(theChartRef.current.hostElement, 'custom-gridlines', customGridlines);
        setState(Object.assign(Object.assign({}, state), { customGridlines }));
    };
    const customUnitsChanged = () => {
        let theChart = theChartRef.current;
        if (theChart) {
            let customUnits = !state.customUnits;
            if (customUnits) {
                setState(Object.assign(Object.assign({}, state), { customUnits: customUnits, xMajorUnit: 7, xMinorUnit: 1, yMajorUnit: 20, yMinorUnit: 5 }));
            }
            else {
                setState(Object.assign(Object.assign({}, state), { customUnits: customUnits, xMajorUnit: null, xMinorUnit: null, yMajorUnit: null, yMinorUnit: null }));
            }
        }
    };
    const xMajorChanged = () => {
        if (theChartRef.current) {
            let xMajor = !state.xMajor;
            setState(Object.assign(Object.assign({}, state), { xMajor: xMajor }));
        }
    };
    const xMinorChanged = () => {
        if (theChartRef.current) {
            let xMinor = !state.xMinor;
            setState(Object.assign(Object.assign({}, state), { xMinor: xMinor }));
        }
    };
    const yMajorChanged = () => {
        if (theChartRef.current) {
            let yMajor = !state.yMajor;
            setState(Object.assign(Object.assign({}, state), { yMajor: yMajor }));
        }
    };
    const yMinorChanged = () => {
        if (theChartRef.current) {
            let yMinor = !state.yMinor;
            setState(Object.assign(Object.assign({}, state), { yMinor: yMinor }));
        }
    };
    return (<div className="container">
      <div className="form-group">
        <h4>
          Gridlines
        </h4>
        <div className="row">
          <div className="col-xs-4">
            <label>
              <input id="customGridlines" type="checkbox" checked={state.customGridlines} onChange={customGridlinesChanged}/>
              Custom CSS
            </label>
            <br />
            <label>
              <input id="customGridlines" type="checkbox" checked={state.customUnits} onChange={customUnitsChanged}/>
              Custom Units
            </label>
          </div>
          <div className="col-xs-4">
            <label>
              <input id="x-major" type="checkbox" checked={state.xMajor} onChange={xMajorChanged}/>
              X Major
            </label>
            <br />
            <label>
              <input id="x-minor" type="checkbox" checked={state.xMinor} onChange={xMinorChanged}/>
              X Minor
            </label>

          </div>
          <div className="col-xs-4">
            <label>
              <input id="y-major" type="checkbox" checked={state.yMajor} onChange={yMajorChanged}/>
              Y Major
            </label>
            <br />
            <label>
              <input id="y-minor" type="checkbox" checked={state.yMinor} onChange={yMinorChanged}/>
              Y Minor
            </label>
          </div>
        </div>
      </div>
      <div className="form-group">
        <Chart.FlexChart chartType="Candlestick" bindingX="date" palette={palette} itemsSource={data} initialized={chartInitialized}>
          <Chart.FlexChartSeries binding="high,low,open,close" name="Alphabet Inc"/>
          <Chart.FlexChartLegend position="None"/>
          <Chart.FlexChartAxis wjProperty="axisX" format="MMM dd" axisLine={true} majorTickMarks="Cross" minorTickMarks="None" majorGrid={state.xMajor} minorGrid={state.xMinor} majorUnit={state.xMajorUnit} minorUnit={state.xMinorUnit}/>
          <Chart.FlexChartAxis min={790} max={860} wjProperty="axisY" format="c0" axisLine={true} majorTickMarks="Cross" minorTickMarks="None" majorGrid={state.yMajor} minorGrid={state.yMinor} majorUnit={state.yMajorUnit} minorUnit={state.yMinorUnit}/>
        </Chart.FlexChart>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
