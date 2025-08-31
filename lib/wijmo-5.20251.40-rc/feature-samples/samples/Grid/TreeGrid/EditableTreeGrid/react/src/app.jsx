import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { workers } from './data';
function App() {
    const workerGridRef = useRef(null);
    const initialWorkerGrid = useEvent((grid) => {
        workerGridRef.current = grid;
        workerGridRef.current.rows.forEach((row) => {
            row.isReadOnly = false;
        });
    });
    const onBeginningEdit = useEvent((flexGird, e) => {
        let item = flexGird.rows[e.row].dataItem, binding = flexGird.columns[e.col].binding;
        if (!(binding in item)) { // property not on this item?
            e.cancel = true; // can't edit!
        }
    });
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid itemsSource={workers} headersVisibility="Column" selectionMode="Row" beginningEdit={onBeginningEdit} childItemsPath={['checks', 'earnings']} initialized={initialWorkerGrid}>
        <wjcGrid.FlexGridColumn binding="name" isReadOnly={true}/>
        <wjcGrid.FlexGridColumn binding="hours" dataType="Number" format="n2"/>
        <wjcGrid.FlexGridColumn binding="rate" dataType="Number" format="n2"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
