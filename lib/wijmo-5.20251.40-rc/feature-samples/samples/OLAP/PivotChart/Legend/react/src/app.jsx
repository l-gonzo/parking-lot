import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as Olap from '@mescius/wijmo.react.olap';
import * as Input from '@mescius/wijmo.react.input';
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
    });
    const onShowLegendOptionChanged = useEvent((combo) => {
        if (pivotChartRef.current) {
            pivotChartRef.current.showLegend = wjcOlap.LegendVisibility[combo.text];
        }
    });
    return (<div className="container-fluid">
      <Olap.PivotChart showTitle={true} itemsSource={ngChart} initialized={initializePivotChart} showLegend="Auto"/>
      <br />
      <label>
        Show Legend
        <Input.ComboBox textChanged={onShowLegendOptionChanged} itemsSource={['Auto', 'Always', 'Never']}/>
      </label>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
