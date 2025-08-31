import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { Tooltip, format } from '@mescius/wijmo';
import './app.css';
import { countries, data } from './data';
function App() {
    const flexInitialized = useEvent((flexgrid) => {
        let toolTip = new Tooltip();
        flexgrid.resizingColumn.addHandler((s, e) => {
            let cell = s.columnHeaders.getCellElement(0, e.col);
            let col = e.panel.columns[e.col];
            let tip = format('Column: <b>{col}</b>, Width: <b>{wid:n0}px</b>', {
                col: col.header || '[no header]',
                wid: col.width
            });
            toolTip.show(cell, tip);
        });
        flexgrid.resizedColumn.addHandler(() => {
            toolTip.hide();
        });
    });
    return (<main className="container-fluid">
      <FlexGrid allowAddNew={true} initialized={flexInitialized} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" width={50} isReadOnly={true}/>
        <FlexGridColumn binding="country" header="Country" isRequired={true} dataMap={countries}/>
        <FlexGridColumn binding="sales" header="Sales" format="n2"/>
        <FlexGridColumn binding="expenses" header="Expenses" format="n2"/>
        <FlexGridColumn binding="overdue" header="Overdue"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
