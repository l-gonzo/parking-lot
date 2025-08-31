import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <p>
        This example shows how you can use a <b>flex</b> layout
        within the cells to center the content vertically:
      </p>
      <FlexGrid allowResizing={wjGrid.AllowResizing.Both} deferResizing={true} itemsSource={data} initialized={(s) => {
            s.rows.defaultSize = 45;
            s.columnHeaders.rows.defaultSize = 65;
        }}>
        <FlexGridColumn binding="id" header="ID" width={50}/>
        <FlexGridColumn binding="country" header="Country"/>
        <FlexGridColumn binding="product" header="Product"/>
        <FlexGridColumn binding="sales" header="Sales" format="c0"/>
        <FlexGridColumn binding="expenses" header="Expenses" format="c0"/>
        <FlexGridColumn binding="active" header="Active"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
