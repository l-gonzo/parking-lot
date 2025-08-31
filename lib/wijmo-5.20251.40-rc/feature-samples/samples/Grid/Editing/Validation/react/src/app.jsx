import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { changeType, DataType, isNumber } from '@mescius/wijmo';
import './app.css';
import { countries, data } from './data';
function App() {
    const initializeGrid = useEvent((flex) => {
        flex.cellEditEnding.addHandler((s, e) => {
            let col = s.columns[e.col];
            if (col.binding == 'sales' || col.binding == 'expenses') {
                let value = changeType(s.activeEditor.value, DataType.Number, col.format);
                if (!isNumber(value) || value < 0) {
                    e.cancel = true;
                    e.stayInEditMode = true;
                    alert('Please enter a positive amount.');
                }
            }
        });
    });
    return (<main className="container-fluid">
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
