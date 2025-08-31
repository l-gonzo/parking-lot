import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const initializeGrid = useEvent((flex) => {
        flex.beginningEdit.addHandler((s, e) => {
            let item = e.getRow().dataItem, binding = e.getColumn().binding;
            if (item.overdue && binding != 'overdue') { // prevent editing overdue items
                e.cancel = true;
            }
        });
    });
    return (<main className="container-fluid">
      <FlexGrid initialized={initializeGrid} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" width={50} isReadOnly={true}/>
        <FlexGridColumn binding="country" header="Country" isRequired={true}/>
        <FlexGridColumn binding="sales" header="Sales" isRequired={false}/>
        <FlexGridColumn binding="expenses" header="Expenses" isRequired={false}/>
        <FlexGridColumn binding="overdue" header="Overdue"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
