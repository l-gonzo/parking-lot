import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { MultiRow } from '@mescius/wijmo.react.grid.multirow';
import { GroupRow } from '@mescius/wijmo.grid';
import './app.css';
import { data, layout } from './data';
function App() {
    const [multiRowGroupHeaders, setMultiRowGroupHeaders] = useState(true);
    const initialized = (sender) => {
        sender.collapseGroupsToLevel(1);
        // Push aggregate rows as per Multirow's layout definition
        sender.columnFooters.rows.push(new GroupRow());
        sender.columnFooters.rows.push(new GroupRow());
        sender.bottomLeftCells.setCellData(1, 0, 'Σ');
    };
    return (<div className="container-fluid">
      <label>
        multiRowGroupHeaders:
        <input type="checkbox" defaultChecked={multiRowGroupHeaders} onChange={(e) => {
            setMultiRowGroupHeaders(e.target.checked);
        }}/>
      </label>
      <MultiRow itemsSource={data} layoutDefinition={layout} multiRowGroupHeaders={multiRowGroupHeaders} initialized={initialized}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
