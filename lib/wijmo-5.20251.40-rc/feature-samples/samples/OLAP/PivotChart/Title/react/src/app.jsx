import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { data } from './data';
const ngChart = new wjcOlap.PivotEngine({
    itemsSource: data,
    valueFields: ['Amount'],
    rowFields: ['Buyer', 'Type'], // by buyer and type
});
function App() {
    const pivotChartRef = useRef(null);
    const initializePivotChart = useEvent((pivotChart) => {
        pivotChartRef.current = pivotChart;
        pivotChartRef.current.engine.fields.getField('Amount').format = 'c0';
        document.querySelector("#inputShowChartTitle").checked = true;
    });
    const onChartTitleClick = (e) => {
        pivotChartRef.current.showTitle = e.target.checked;
    };
    return (<div className="container-fluid">
      <Olap.PivotChart showTitle={true} itemsSource={ngChart} initialized={initializePivotChart} showLegend="Auto"/>
      <br />
      <label>
        Show Chart Title
        <input id="inputShowChartTitle" type="checkbox" onClick={onChartTitleClick}>
        </input>
      </label>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
