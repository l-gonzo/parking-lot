import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjChart from '@mescius/wijmo.react.chart';
import * as wjChartAnalytics from '@mescius/wijmo.react.chart.analytics';
import './app.css';
import { getData } from './data';
function App() {
    const [data, setData] = useState(getData());
    const [connectorLines, setConnectorLines] = useState(false);
    const [showTotal, setShowTotal] = useState(false);
    const onWaterfallInitialized = useEvent((sender) => {
        sender.styles = {
            start: { fill: 'blue', stroke: 'blue' },
            total: { fill: 'yellow', stroke: 'yellow' },
            falling: { fill: 'red', stroke: 'red' },
            rising: { fill: 'green', stroke: 'green' },
            connectorLines: { stroke: 'blue', 'stroke-dasharray': '3, 1' }
        };
    });
    const randomizeData = useEvent(() => {
        setData(getData());
    });
    const updateConnectorLinesStatus = useEvent((target) => {
        setConnectorLines(target.checked);
    });
    const updateTotalStatus = useEvent((target) => {
        setShowTotal(target.checked);
    });
    return (<div className="container-fluid">
      <div className="form-group">
        <label htmlFor="iptConnectorLines">Show Connector Lines: </label>
        <input id="iptConnectorLines" type="checkbox" defaultChecked={false} onChange={e => updateConnectorLinesStatus(e.target)}/>
      </div>

      <div className="form-group">
        <label htmlFor="iptShowTotal">Show Total Bar: </label>
        <input id="iptShowTotal" type="checkbox" defaultChecked={false} onChange={e => updateTotalStatus(e.target)}/>
      </div>

      <div className="form-group">
        <label htmlFor="btnRandomize">Randomize Data</label>
        <button id="btnRandomize" className="btn btn-default" onClick={randomizeData}>
          Go
        </button>
      </div>
      <wjChart.FlexChart itemsSource={data} bindingX="date">
        <wjChartAnalytics.FlexChartWaterfall name="Increase,Decrease,Total" binding="sales" connectorLines={connectorLines} showTotal={showTotal} initialized={onWaterfallInitialized}/>
      </wjChart.FlexChart>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
