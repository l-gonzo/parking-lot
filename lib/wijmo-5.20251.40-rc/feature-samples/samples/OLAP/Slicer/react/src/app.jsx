import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import * as Olap from '@mescius/wijmo.react.olap';
import * as wjcOlap from '@mescius/wijmo.olap';
import './app.css';
import { getData } from './data';
const ng = new wjcOlap.PivotEngine({
    itemsSource: getData(1000),
    valueFields: ['Amount'],
    rowFields: ['Buyer'],
    filterFields: ['Date'] // filter
});
const fldAmount = ng.fields.getField('Amount');
fldAmount.format = 'c0';
const fldDate = ng.fields.getField('Date');
fldDate.format = 'MMMM yyyy';
function App() {
    const [showHeader, setShowHeader] = useState(true);
    const [showCheckboxes, setShowCheckboxes] = useState(false);
    const slicer = useRef(null);
    const onShowHeaderClick = (e) => {
        setShowHeader(e.target.checked);
    };
    const onShowCheckboxesClick = (e) => {
        setShowCheckboxes(e.target.checked);
    };
    const onEditFieldClick = () => {
        ng.editField(slicer.current.field);
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-sm-6">
          <p>Slicer:</p>
          <Olap.Slicer id="sample-slicer" field={fldDate} initialized={(control) => slicer.current = control} showCheckboxes={showCheckboxes} showHeader={showHeader}/>
        </div>
        <div className="col-sm-6">
          <p>
            Amount spent by each buyer.
          </p>
          <Olap.PivotGrid itemsSource={ng}/>
        </div>
      </div>
      <p>
        You can customize the <b>Slicer</b> control to hide or show
        a header, and to hide or show checkboxes next to each item:
      </p>
      <label>
        Show Header
        <input id="showHeader" type="checkbox" checked={showHeader} onClick={onShowHeaderClick}/>
      </label>
      <br />
      <label>
        Show Checkboxes
        <input id="showCheckboxes" type="checkbox" checked={showCheckboxes} onClick={onShowCheckboxesClick}/>
      </label>
      <p>
        If you change the <b>format</b> property of the field
        being filtered by the <b>Slicer</b>, the value list
        is updated automatically:
      </p>
      <button className="btn btn-primary" id="editfield" onClick={onEditFieldClick}>
        Edit Date Field...
      </button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
