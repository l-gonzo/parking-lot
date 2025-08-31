import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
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
ngPanel.fields.getField('Amount').format = 'c0';
ngPanel.fields.getField('Date').format = 'yyyy';
function App() {
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-5">
          <p>
            Drag and drop fields to build views:
          </p>
          <Olap.PivotPanel itemsSource={ngPanel}/>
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
