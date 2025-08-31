import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcOlap from '@mescius/wijmo.olap';
import '@mescius/wijmo.chart.render';
import './app.css';
import { data } from './data';
const ngChart = new wjcOlap.PivotEngine({
    itemsSource: data,
    valueFields: ['Amount'],
    rowFields: ['Buyer', 'Type'], // by buyer and type
});
function App() {
    const [showTitle, setShowTitle] = useState(true);
    const pivotChartRef = useRef(null);
    const handleInputChange = (input) => {
        setShowTitle(input.target.checked);
    };
    const initializePivotChart = useEvent((pivotChart) => {
        pivotChartRef.current = pivotChart;
        pivotChartRef.current.engine.fields.getField('Amount').format = 'c0';
    });
    const onExportClick = (e) => {
        if (e.target instanceof HTMLButtonElement) {
            pivotChartRef.current.saveImageToFile('FlexChart.' + e.target.textContent.trim());
        }
    };
    return (<div className="container-fluid">
      <Olap.PivotChart showTitle={showTitle} itemsSource={ngChart} initialized={initializePivotChart} showLegend="Auto"/>
      <br />
      <label>
        Show Chart Title <input id="chartTitle" type="checkbox" defaultChecked onChange={handleInputChange}/>
      </label>
      <div className="btn-container" onClick={onExportClick}>
        Export to
        <button className="btn btn-default">PNG</button>
        <button className="btn btn-default">JPEG</button>
        <button className="btn btn-default">SVG</button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
