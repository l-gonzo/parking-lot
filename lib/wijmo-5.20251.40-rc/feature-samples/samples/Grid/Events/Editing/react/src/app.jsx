import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { countries, data } from './data';
function App() {
    const [logText, setLogText] = useState("please select a range on the grid");
    const flexInitialized = useEvent((flexgrid) => {
        setLogText('');
        flexgrid.beginningEdit.addHandler((s, e) => {
            let col = s.columns[e.col];
            if (col.binding != "overdue") {
                let item = s.rows[e.row].dataItem;
                if (item.overdue) { // prevent editing overdue items
                    e.cancel = true;
                    setLogText('Overdue items cannot be edited');
                }
            }
        });
        flexgrid.cellEditEnding.addHandler((s, e) => {
            setLogText('');
            let col = s.columns[e.col];
            if (col.binding == 'sales' || col.binding == 'expenses') {
                let value = wjcCore.changeType(s.activeEditor.value, wjcCore.DataType.Number, col.format);
                if (!wjcCore.isNumber(value) || value < 0) { // prevent negative sales/expenses
                    e.cancel = true;
                    setLogText('Please enter a positive amount');
                }
            }
        });
    });
    return (<main className="container-fluid">
      <div className="log">{logText}</div>
      <FlexGrid autoClipboard={false} itemsSource={data} initialized={flexInitialized}>
        <FlexGridColumn binding="id" header="ID" width={50} isReadOnly={true}/>
        <FlexGridColumn binding="country" header="Country" dataMap={countries} isRequired={true}/>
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
