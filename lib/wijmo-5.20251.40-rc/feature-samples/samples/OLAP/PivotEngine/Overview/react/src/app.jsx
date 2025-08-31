import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as Grid from '@mescius/wijmo.react.grid';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ng = new wjcOlap.PivotEngine({
    itemsSource: getData(10000),
    showRowTotals: 'Subtotals',
    fields: [
        { binding: 'date', header: 'Quarter', format: '\"Q\"q yyyy' },
        { binding: 'date', header: 'Month', format: 'MMMM' },
        { binding: 'agent', header: 'Agent' },
        { binding: 'region', header: 'Region' },
        { binding: 'platform', header: 'Platform' },
        { binding: 'product', header: 'Product' },
        { binding: 'sales', header: 'Sales', format: 'c2' },
        { binding: 'downloads', header: 'Downloads', format: 'n0' },
        { binding: 'revenue', header: 'Revenue', format: 'c2' },
    ],
    rowFields: ['Quarter', 'Region'],
    columnFields: ['Platform', 'Product'],
    valueFields: ['Sales', 'Downloads', 'Revenue']
});
function App() {
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-5">
          <p>Raw data:</p>
          <Grid.FlexGrid itemsSource={ng.collectionView}/>
        </div>
        <div className="col-sm-7">
          <p>
            Sales, downloads, and revenue per quarter.
          </p>
          <Olap.PivotGrid itemsSource={ng}/>
        </div>
      </div>
      <p>
        The view is live. If you edit the raw data, the summary
        view is automatically updated.
      </p>
      <p>
        The pivot grid shows how much each region contributed
        to sales, downloads, and revenue per quarter. If you
        double-click any cell, you will see a detail dialog
        showing the items that make up the total.
      </p>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
