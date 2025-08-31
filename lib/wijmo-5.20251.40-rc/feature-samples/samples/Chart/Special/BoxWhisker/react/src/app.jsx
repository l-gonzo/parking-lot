import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalytics from '@mescius/wijmo.react.chart.analytics';
import './app.css';
import { palette, getData } from './data';
function App() {
    const [data, setData] = useState(getData());
    const [rotated, setRotated] = useState(false);
    const [showMeanLine, setShowMeanLine] = useState(false);
    const [showMeanMarker, setShowMeanMarker] = useState(false);
    const [showInnerPoints, setShowInnerPoints] = useState(false);
    const [showOutliers, setShowOutliers] = useState(false);
    const initChart = (sender) => {
        sender.tooltip.content = '{seriesName}: <b>{x}</b>';
    };
    const randomizeData = () => {
        setData(getData());
    };
    const updateInnerPointsStatus = (target) => {
        setShowInnerPoints(target.checked);
    };
    const updateOutliers = (target) => {
        setShowOutliers(target.checked);
    };
    const updateMeanLine = (target) => {
        setShowMeanLine(target.checked);
    };
    const updateMeanMarker = (target) => {
        setShowMeanMarker(target.checked);
    };
    const updateRrotated = (target) => {
        setRotated(target.checked);
    };
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="innerPoints">Show Inner Points:</label>
        <input id="innerPoints" type="checkbox" defaultChecked={false} onChange={e => updateInnerPointsStatus(e.target)}/>

        <label htmlFor="outliers">Show Outliers:</label>
        <input id="outliers" type="checkbox" defaultChecked={false} onChange={e => updateOutliers(e.target)}/>
      </div>
      <div className="form-group">
        <label htmlFor="meanline">Show Mean Line:</label>
        <input id="meanline" type="checkbox" defaultChecked={false} onChange={e => updateMeanLine(e.target)}/>

        <label htmlFor="meanmarker">Show Mean Marker:</label>
        <input id="meanmarker" type="checkbox" defaultChecked={false} onChange={e => updateMeanMarker(e.target)}/>
      </div>
      <div className="form-group">
        <label htmlFor="rotated">Rotated:</label>
        <input id="rotated" type="checkbox" defaultChecked={false} onChange={e => updateRrotated(e.target)}/>

        <label htmlFor="btnRandomize">Randomize Data</label>
        <button id="btnRandomize" className="btn btn-default" onClick={randomizeData}>
          Go
        </button>
      </div>
      <wjChart.FlexChart bindingX="country" itemsSource={data} initialized={initChart} palette={palette} rotated={rotated}>
        <wjChartAnalytics.FlexChartBoxWhisker binding="sales" name="Sales" groupWidth={0.7} gapWidth={0.2} showMeanLine={showMeanLine} showMeanMarker={showMeanMarker} showInnerPoints={showInnerPoints} showOutliers={showOutliers}>
        </wjChartAnalytics.FlexChartBoxWhisker>
        <wjChartAnalytics.FlexChartBoxWhisker binding="expenses" name="Expenses" groupWidth={0.7} gapWidth={0.2} showMeanLine={showMeanLine} showMeanMarker={showMeanMarker} showInnerPoints={showInnerPoints} showOutliers={showOutliers}>
        </wjChartAnalytics.FlexChartBoxWhisker>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
