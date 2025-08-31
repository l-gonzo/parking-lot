import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ng = new wjcOlap.PivotEngine({
    autoGenerateFields: false,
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
    rowFields: ['Quarter'],
    columnFields: ['Platform'],
    valueFields: ['Sales', 'Downloads', 'Revenue']
});
function App() {
    const onSaveClick = () => {
        localStorage.viewDefinition = ng.viewDefinition;
    };
    const onLoadClick = () => {
        if (localStorage.viewDefinition) {
            ng.viewDefinition = localStorage.viewDefinition;
        }
    };
    const onButtonClick = (e) => {
        switch (e.target.id) {
            case 'basic':
                ng.rowFields.clear();
                ng.columnFields.clear();
                ng.valueFields.clear();
                ng.rowFields.push('Quarter');
                ng.columnFields.push('Platform');
                ng.valueFields.push('Sales', 'Downloads', 'Revenue');
                break;
            case 'region':
                ng.rowFields.clear();
                ng.columnFields.clear();
                ng.valueFields.clear();
                ng.rowFields.push('Quarter', 'Region');
                ng.valueFields.push('Sales', 'Downloads', 'Revenue');
                break;
            case 'agent-product':
                ng.rowFields.clear();
                ng.columnFields.clear();
                ng.valueFields.clear();
                ng.rowFields.push('Quarter', 'Agent');
                ng.columnFields.push('Platform', 'Product');
                ng.valueFields.push('Sales', 'Downloads', 'Revenue');
                break;
            case 'quarter-month':
                ng.rowFields.clear();
                ng.columnFields.clear();
                ng.valueFields.clear();
                ng.rowFields.push('Quarter', 'Month');
                ng.valueFields.push('Sales', 'Downloads', 'Revenue');
                break;
        }
    };
    return (<div className="container-fluid">
      <div id="buttons" className="buttons" onClick={onButtonClick}>
        <button id="basic" className="btn btn-success">
          Quarterly/Platform View
        </button>
        <button id="region" className="btn btn-success">
          Regional View
        </button>
        <button id="agent-product" className="btn btn-success">
          Agent/Product View
        </button>
        <button id="quarter-month" className="btn btn-success">
          Quarterly/Monthly View
        </button>
      </div>
      <p>
        Use these buttons to save and load views:
      </p>
      <div className="buttons">
        <button id="save" className="btn btn-primary" onClick={onSaveClick}>
          Save View
        </button>
        <button id="load" className="btn btn-primary" onClick={onLoadClick}>
          Load View
        </button>
      </div>
      <div className="row">
        <div className="col-sm-6">
          <p>
            Use the <b>PivotPanel</b> control to edit the view:
          </p>
          <Olap.PivotPanel itemsSource={ng}/>
        </div>
        <div className="col-sm-6">
          <p>
            Use the <b>PivotGrid</b> control to see the results:
          </p>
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
