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
    itemsSource: getData(),
    valueFields: ['Amount'],
    rowFields: ['Buyer', 'Type'] // summarize amounts
});
ngPanel.fields.getField('Amount').format = 'c0';
function App() {
    const onSaveViewClick = () => {
        if (ngPanel.isViewDefined) {
            localStorage.viewDefinition = ngPanel.viewDefinition;
        }
    };
    const onRestoreViewClick = () => {
        if (localStorage.viewDefinition) {
            ngPanel.viewDefinition = localStorage.viewDefinition;
        }
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-5">
          <p>
            Drag and drop fields to build views:
          </p>
          <Olap.PivotPanel id="sample-panel" itemsSource={ngPanel}/>
          <p>
            For example, drag the "Buyer" field from the "Rows" list
            to the "Columns" list.
          </p>
        </div>
        <div className="col-sm-7">
          <p>
            Summary for the current view definition:
          </p>
          <Olap.PivotGrid itemsSource={ngPanel}/>
          <Olap.PivotChart itemsSource={ngPanel} showTitle={false} show-legend="Auto"></Olap.PivotChart>
        </div>
      </div>
      <p>
        View definitions can be saved and restored using the
        PivotEngine's <b>viewDefinition</b> property:
      </p>
      <button id="saveView" className="btn btn-default" onClick={onSaveViewClick}>
        Save View
      </button>
      <button id="restoreView" className="btn btn-default" onClick={onRestoreViewClick}>
        Restore View
      </button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
