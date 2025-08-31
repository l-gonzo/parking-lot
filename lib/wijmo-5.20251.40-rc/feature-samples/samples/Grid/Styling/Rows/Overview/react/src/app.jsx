import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const gridRef = useRef(null);
    const initialGrid = useEvent((grid) => {
        gridRef.current = grid;
    });
    const onloadedRows = useEvent((grid) => {
        for (let i = 0; i < grid.rows.length; i++) {
            let row = grid.rows[i];
            let item = row.dataItem;
            if (item.sales > 6000) {
                row.cssClass = 'high-value';
            }
            else if (item.sales < 1000) {
                row.cssClass = 'low-value';
            }
        }
    });
    const onShowAlternatingRowsClick = (e) => {
        gridRef.current.alternatingRowStep = e.target.checked ? 1 : 0;
    };
    return (<main className="container-fluid">
      <label>
        showAlternatingRows
        <input type="checkbox" onClick={onShowAlternatingRowsClick}/>
      </label>
      <wjcGrid.FlexGrid loadedRows={onloadedRows} itemsSource={data} alternatingRowStep={0} initialized={initialGrid}>
        <wjcGrid.FlexGridColumn binding="id" header="ID" width={50}/>
        <wjcGrid.FlexGridColumn binding="country" header="Country"/>
        <wjcGrid.FlexGridColumn binding="product" header="Product"/>
        <wjcGrid.FlexGridColumn binding="sales" header="Sales" format="c0"/>
        <wjcGrid.FlexGridColumn binding="expenses" header="Expenses" format="c0"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
