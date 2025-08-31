import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { DataType, changeType, isNumber } from '@mescius/wijmo';
import './app.css';
import { data, countries } from './data';
function App() {
    const [editMsg, setEditMsg] = useState('&nbsp;');
    const initializeGrid = useEvent((flex) => {
        flex.beginningEdit.addHandler((s, e) => {
            let msg = '&nbsp;';
            let col = s.columns[e.col];
            if (col.binding != 'overdue') {
                let item = s.rows[e.row].dataItem;
                if (item.overdue) { // prevent editing overdue items
                    e.cancel = true;
                    msg = 'Overdue items cannot be edited';
                }
            }
            setEditMsg(msg);
        });
        flex.cellEditEnding.addHandler((s, e) => {
            let msg = '&nbsp;';
            let col = s.columns[e.col];
            if (col.binding == 'sales' || col.binding == 'expenses') {
                let value = changeType(s.activeEditor.value, DataType.Number, col.format);
                if (!isNumber(value) || value < 0) { // prevent negative sales/expenses
                    e.cancel = true;
                    msg = 'Please enter a positive amount';
                }
            }
            setEditMsg(msg);
        });
    });
    return (<main className="container-fluid">
      <div className="edit-msg" dangerouslySetInnerHTML={{ __html: editMsg }}/>
      <FlexGrid initialized={initializeGrid} itemsSource={data}>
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
