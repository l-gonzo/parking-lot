import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { DataType } from '@mescius/wijmo';
import './app.css';
import { countries, data } from './data';
function App() {
    const startEditing = useEvent((flex) => {
        const index = flex.selection.col;
        const col = index > -1 ? flex.columns[index] : null;
        if (col && !col.isReadOnly && col.dataType !== DataType.Boolean) {
            setTimeout(() => {
                flex.startEditing(false); // quick mode
            }, 50); // let the grid update first
        }
    });
    return (<main className="container-fluid">
      <FlexGrid itemsSource={data} gotFocus={startEditing} selectionChanged={startEditing}>
        <FlexGridColumn header="ID" binding="id" width={50} isReadOnly={true}/>
        <FlexGridColumn header="Country" binding="country" dataMap={countries}/>
        <FlexGridColumn header="Sales" binding="sales"/>
        <FlexGridColumn header="Expenses" binding="expenses"/>
        <FlexGridColumn header="Overdue" binding="overdue"/>
      </FlexGrid>
    </main>);
}
;
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
