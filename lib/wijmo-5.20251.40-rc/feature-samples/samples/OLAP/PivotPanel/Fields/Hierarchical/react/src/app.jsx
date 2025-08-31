import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { PivotPanel, PivotGrid } from '@mescius/wijmo.react.olap';
import { PivotEngine } from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ng = new PivotEngine({
    autoGenerateFields: false,
    fields: [
        {
            header: 'Dimensions', subFields: [
                { header: 'Buyer', binding: 'buyer' },
                { header: 'Type', binding: 'type' },
                {
                    header: 'Date', subFields: [
                        { header: 'Year', binding: 'date', format: 'yyyy' },
                        { header: 'Quarter', binding: 'date', format: '"Q"Q' },
                        { header: 'Month', binding: 'date', format: 'MMM' },
                    ]
                }
            ]
        },
        {
            header: 'Measures', subFields: [
                { header: 'Amount', binding: 'amount', format: 'c0' }
            ]
        }
    ],
    valueFields: ['Amount'],
    rowFields: ['Year', 'Quarter'],
    columnFields: ['Buyer'],
    showRowTotals: 'Subtotals',
    itemsSource: getData(), // raw data
});
function App() {
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-4">
          <PivotPanel id="sample-panel" itemsSource={ng}/>
        </div>
        <div className="col-sm-8">
          <PivotGrid itemsSource={ng}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
