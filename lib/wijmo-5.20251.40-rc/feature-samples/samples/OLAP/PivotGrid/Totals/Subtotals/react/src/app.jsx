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
    showRowTotals: 'None',
    showColumnTotals: 'Subtotals',
});
ng.fields.getField('Amount').format = 'c0';
ng.fields.getField('Date').format = 'yyyy';
function App() {
    const [showRowTotals, setShowRowTotals] = useState(wjcOlap.ShowTotals.None);
    const [showColumnTotals, setShowColumnTotals] = useState(wjcOlap.ShowTotals.Subtotals);
    const pivotGridRef = useRef(null);
    const initializePivotGrid = useEvent((pivotGrid) => {
        pivotGridRef.current = pivotGrid;
    });
    const onShowRowTotalsClick = (e) => {
        pivotGridRef.current.engine.showRowTotals = e.target.checked ?
            wjcOlap.ShowTotals.Subtotals : wjcOlap.ShowTotals.None;
        setShowRowTotals(pivotGridRef.current.engine.showRowTotals);
    };
    const onShowColumnTotalsClick = (e) => {
        pivotGridRef.current.engine.showColumnTotals = e.target.checked ?
            wjcOlap.ShowTotals.Subtotals : wjcOlap.ShowTotals.None;
        setShowColumnTotals(pivotGridRef.current.engine.showColumnTotals);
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
        You can configure the <b>PivotEngine</b> to show the row totals
        using the <b>showRowTotals</b> property:
      </p>
      <label>
        showRowTotals:{' '}
        <input id="showRowTotals" type="checkbox" onClick={onShowRowTotalsClick}/>
      </label>
      <p>
        You can configure the <b>PivotGrid</b> to show column totals
        using the <b>showColumnTotals</b> property:
      </p>
      <label>
        showColumnTotals:{' '}
        <input id="showColumnTotals" type="checkbox" checked={Boolean(showColumnTotals)} onClick={onShowColumnTotalsClick}/>
      </label>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
