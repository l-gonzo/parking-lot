import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as Olap from '@mescius/wijmo.react.olap';
import * as Input from '@mescius/wijmo.react.input';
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
    const pivotChartRef = useRef(null);
    const initializePivotChart = useEvent((pivotChart) => {
        pivotChartRef.current = pivotChart;
        pivotChartRef.current.engine.fields.getField('Amount').format = 'c0';
        document.querySelector("#inputShowChartTitle").checked = true;
    });
    const onChartTypeChanged = useEvent((combo) => {
        if (pivotChartRef.current) {
            pivotChartRef.current.chartType = wjcOlap.PivotChartType[combo.text];
        }
    });
    const onShowLegendOptionChanged = useEvent((combo) => {
        if (pivotChartRef.current) {
            pivotChartRef.current.showLegend = wjcOlap.LegendVisibility[combo.text];
        }
    });
    const onChartTitleClick = (e) => {
        pivotChartRef.current.showTitle = e.target.checked;
    };
    const onExportClick = (e) => {
        if (e.target instanceof HTMLButtonElement) {
            pivotChartRef.current.saveImageToFile('FlexChart.' + e.target.textContent.trim());
        }
    };
    return (<div className="container-fluid">
      <Olap.PivotChart showTitle={true} itemsSource={ngChart} initialized={initializePivotChart} showLegend="Auto"/>
      <label>
        Chart Type
        <Input.ComboBox textChanged={onChartTypeChanged} itemsSource={['Column', 'Bar', 'Line', 'Area', 'Pie']}/>
        <br />
      </label>
      <br />
      <label>
        Show Legend
        <Input.ComboBox textChanged={onShowLegendOptionChanged} itemsSource={['Auto', 'Always', 'Never']}/>
      </label>
      <br />
      <label>
        Show Chart Title
        <input id="inputShowChartTitle" type="checkbox" onClick={onChartTitleClick}>
        </input>
      </label>
      <br />
      <div onClick={onExportClick}>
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
