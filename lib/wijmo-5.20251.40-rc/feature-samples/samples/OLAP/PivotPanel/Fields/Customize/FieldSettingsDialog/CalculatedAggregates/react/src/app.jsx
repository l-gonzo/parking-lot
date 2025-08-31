import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import { PivotEngine } from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ng = new PivotEngine({
    autoGenerateFields: false,
    itemsSource: getData(10000),
    showColumnTotals: 'GrandTotals',
    showRowTotals: 'Subtotals',
    fields: [
        { binding: 'product', header: 'Product' },
        { binding: 'date', header: 'Date', format: 'yyyy \"Q\"q' },
        {
            header: 'Range',
            dataType: 'String',
            aggregate: 'Cnt',
            // use getValue to calculate the sales range (High, Medium, or Low)
            getValue: (item) => {
                let sales = item.sales;
                return sales <= 13 ? 'Low' : sales >= 17 ? 'High' : 'Medium';
            }
        },
        { binding: 'sales', header: 'Sales', format: 'n0' },
        { binding: 'downloads', header: 'Downloads', format: 'n0' },
        {
            header: 'Conversion',
            dataType: 'Number',
            format: 'p0',
            // getAggregateValue computes an aggregate from a summary row (Sales/Downloads)
            getAggregateValue: (row) => row.Downloads ? row.Sales / row.Downloads : 0
        }
    ],
    rowFields: ['Date', 'Range'],
    valueFields: ['Sales', 'Downloads', 'Conversion']
});
function App() {
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-6">
          <Olap.PivotPanel itemsSource={ng}/>
        </div>
        <div className="col-sm-6">
          <Olap.PivotGrid itemsSource={ng}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
