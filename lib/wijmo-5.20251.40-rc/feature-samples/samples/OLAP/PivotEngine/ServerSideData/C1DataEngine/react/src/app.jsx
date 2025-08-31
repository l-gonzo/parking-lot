import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
const ngCube = new wjcOlap.PivotEngine({
    // connect to ComponentOne Data Service
    itemsSource: 'https://developer.mescius.com/componentone/demos/aspnet/c1webapi/latest/api/dataengine/complex10',
    // build default view
    valueFields: ['Sales', 'Downloads'],
    rowFields: ['Country', 'Product']
});
function App() {
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-6">
          <p>
            Drag and drop fields to build views:
          </p>
          <Olap.PivotPanel itemsSource={ngCube}/>
        </div>
        <div className="col-sm-6">
          <p>
            Summary for the current view definition:
          </p>
          <Olap.PivotGrid itemsSource={ngCube}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
