import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import './app.css';
import { data } from './data';
const newOrders = data.addNewOrders;
const threeLines = data.ldThreeLines;
function App() {
    const [adMultirow, setAdMultirow] = useState({
        allowAddNew: true,
        allowDelete: true
    });
    const onAllNewClick = (target) => {
        adMultirow.allowAddNew = target.checked;
        setAdMultirow(adMultirow);
    };
    const onAllDeleteClick = (target) => {
        adMultirow.allowDelete = target.checked;
        setAdMultirow(adMultirow);
    };
    const initialized = useEvent((adMultirow) => {
        setAdMultirow(adMultirow);
    });
    return (<div className="container-fluid">
      <wjGrid.MultiRow itemsSource={newOrders} layoutDefinition={threeLines} showGroups={false} allowAddNew={adMultirow.allowAddNew} allowDelete={adMultirow.allowDelete} initialized={initialized}/>
      <label>
        <input id="ckbAllNew" type="checkbox" defaultChecked={true} onClick={e => onAllNewClick(e.target)}/>
        Allow Add New
      </label>
      <br />
      <label>
        <input id="ckbAllDelete" type="checkbox" defaultChecked={true} onClick={e => onAllDeleteClick(e.target)}/>
        Allow Delete
      </label>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
