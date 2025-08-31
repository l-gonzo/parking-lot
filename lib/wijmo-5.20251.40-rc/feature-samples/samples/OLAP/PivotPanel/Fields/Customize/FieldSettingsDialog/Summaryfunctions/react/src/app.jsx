import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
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
    const onEditClick = () => {
        ngPanel.editField(ngPanel.fields.getField('Amount'));
    };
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
      <p>
        You can also invoke the field editor programatically
        using the <b>PivotEngine's</b> <b>editField</b>
        method:
      </p>
      <button id="edit" className="btn btn-primary" onClick={onEditClick}>
        Edit Amount Field
      </button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
