import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect } from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ngPanel = new wjcOlap.PivotEngine({
    itemsSource: getData(1000),
    valueFields: ['Amount'],
    rowFields: ['Buyer', 'Type'] // summarize amounts
});
function App() {
    useEffect(() => {
        ngPanel.fields.getField('Amount').format = 'c0';
        let yearField = ngPanel.fields.getField('Date');
        yearField.header = 'Year';
        yearField.format = 'yyyy';
        let quarterField = new wjcOlap.PivotField(ngPanel, 'date', 'Quarter');
        quarterField.format = '"Q"q';
        ngPanel.fields.splice(1, 0, quarterField);
    }, []);
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-5">
          <p>
            Drag and drop fields to build views:
          </p>
          <Olap.PivotPanel id="sample-panel" itemsSource={ngPanel}/>
        </div>
        <div className="col-sm-7">
          <p>
            Summary for the current view definition:
          </p>
          <Olap.PivotGrid itemsSource={ngPanel}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
