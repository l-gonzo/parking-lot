import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjcGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
function App() {
    const initializedGrid = useEvent((flex) => {
        flex.columnFooters.rows.push(new wjcGrid.GroupRow());
        flex.bottomLeftCells.setCellData(0, 0, 'Σ');
    });
    return (<main className="container-fluid">
      <wjGrid.FlexGrid initialized={initializedGrid} itemsSource={data}>
        <wjGrid.FlexGridColumn binding="id" header="ID" width={60} isReadOnly={true}/>
        <wjGrid.FlexGridColumn binding="country" header="Country"/>
        <wjGrid.FlexGridColumn binding="product" header="Product"/>
        <wjGrid.FlexGridColumn binding="sales" header="Sales" aggregate="Sum"/>
        <wjGrid.FlexGridColumn binding="expenses" header="Expenses" aggregate="Sum"/>
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
