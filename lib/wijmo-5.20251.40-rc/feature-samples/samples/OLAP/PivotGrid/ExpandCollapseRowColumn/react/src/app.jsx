import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ng = new wjcOlap.PivotEngine({
    itemsSource: getData(1000),
    valueFields: ['Amount'],
    rowFields: ['Buyer', 'Type'],
    showRowTotals: 'Subtotals',
    showColumnTotals: 'Subtotals',
});
ng.fields.getField('Amount').format = 'c0';
ng.fields.getField('Date').format = 'yyyy';
function App() {
    const [collapsibleSubtotals, setCollapsibleSubtotals] = useState(true);
    const pivotGridRef = useRef(null);
    const initializePivotGrid = useEvent((pivotGrid) => {
        pivotGridRef.current = pivotGrid;
    });
    const onTotalsBeforeDataClick = (e) => {
        pivotGridRef.current.engine.totalsBeforeData = e.target.checked;
    };
    const onCollapsibleSubtotalsClick = (e) => {
        setCollapsibleSubtotals(!collapsibleSubtotals);
        pivotGridRef.current.collapsibleSubtotals = e.target.checked;
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-5">
          <Olap.PivotPanel itemsSource={ng}/>
        </div>
        <div className="col-sm-7">
          <Olap.PivotGrid itemsSource={ng} initialized={initializePivotGrid}/>
        </div>
      </div>
      <p>
        You can configure the <b>PivotEngine</b> to show the subtotals
        before or after the data using the <b>totalsBeforeData</b>
        property:
      </p>
      <label>
        totalsBeforeData:
        <input id="totalsBeforeData" type="checkbox" onClick={onTotalsBeforeDataClick}/>
      </label>
      <p>
        You can configure the <b>PivotGrid</b> to make row and column
        groups collapsible using the <b>collapsibleSubtotals</b>
        property:
      </p>
      <label>
        collapsibleSubtotals:
        <input id="collapsibleSubtotals" type="checkbox" checked={collapsibleSubtotals} onChange={onCollapsibleSubtotalsClick}/>
      </label>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
