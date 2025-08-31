import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import { isArray } from '@mescius/wijmo';
import { Palettes } from '@mescius/wijmo.chart';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalytics from '@mescius/wijmo.react.chart.analytics';
import './app.css';
import { getData, getComboData } from './data';
function App() {
    const [state, setState] = useState({
        data: getData(),
        comboData: getComboData(),
        chartTypes: ['Column', 'Bar', 'Scatter', 'Line', 'LineSymbols', 'Area', 'Spline', 'SplineSymbols', 'SplineArea'],
        chartType: 'Column',
        errorValue: null,
        errorMode: 'Custom',
        palette: (() => {
            // Get random palette
            let palettes = Object.keys(Palettes).filter(prop => isArray(Palettes[prop]));
            let rand = Math.floor(Math.random() * palettes.length);
            //
            return Palettes[palettes[rand]];
        })()
    });
    const randomizeData = useEvent(() => {
        setState(Object.assign(Object.assign({}, state), { data: getData() }));
    });
    const onChartTypeChanged = useEvent((sender) => {
        setState(Object.assign(Object.assign({}, state), { chartType: sender.selectedValue }));
    });
    const onErrorChanged = useEvent((sender) => {
        setState(Object.assign(Object.assign({}, state), { errorValue: sender.selectedItem.value, errorMode: sender.selectedItem.mode }));
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="chartType">Chart Type:</label>
        <wjInput.ComboBox id="chartType" itemsSource={state.chartTypes} selectedIndexChanged={onChartTypeChanged}>
        </wjInput.ComboBox>
      </div>
      <div className="form-group">
        <label htmlFor="error">Error</label>
        <wjInput.ComboBox id="error" displayMemberPath="hdr" itemsSource={state.comboData} selectedIndexChanged={onErrorChanged}>
        </wjInput.ComboBox>
      </div>
      <div className="form-group">
        <label htmlFor="btnRandomize">Randomize Data</label>
        <button id="btnRandomize" className="btn btn-default" onClick={randomizeData}>
          Go
        </button>
      </div>
      <wjChart.FlexChart bindingX="date" itemsSource={state.data} palette={state.palette} chartType={state.chartType}>
        <wjChartAnalytics.FlexChartErrorBar binding={state.errorValue ? 'amount' : 'amount,errorPlus,errorMinus'} name="Sales" errorBarStyle={{ stroke: 'darkred', strokeWidth: 3 }} value={state.errorValue} errorAmount={state.errorMode}>
        </wjChartAnalytics.FlexChartErrorBar>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
