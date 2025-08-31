import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { toggleClass, isNumber } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const gridRef = useRef(null);
    const initialGrid = useEvent((grid) => {
        gridRef.current = grid;
        grid.autoSizeRows();
    });
    const onFormatItem = useEvent((flexGrid, e) => {
        if (e.panel == flexGrid.cells) {
            let value = e.panel.getCellData(e.row, e.col, false);
            toggleClass(e.cell, 'high-value', isNumber(value) && value > 6000);
            toggleClass(e.cell, 'low-value', isNumber(value) && value < 2000);
        }
    });
    return (<main className="container-fluid">
      <p>This grid shows the effect of these properties:</p>
      <FlexGrid alternatingRowStep={0} autoGenerateColumns={false} itemsSource={data} initialized={initialGrid}>
        <FlexGridColumn binding="id" header="ID" align="center" width={50}/>
        <FlexGridColumn binding="country" header="Country" cssClass="cell-country"/>
        <FlexGridColumn binding="product" header="Product" cssClass="cell-product"/>
        <FlexGridColumn binding="comment" header="Comment" wordWrap={true} width={200}/>
        <FlexGridColumn binding="sales" header="Sales" align="center" format="c0"/>
        <FlexGridColumn binding="expenses" header="Expenses" align="center" format="c0"/>
      </FlexGrid>
      <p>
        The grid below uses <b>formatItem</b> to add class names to numeric cells
        so their style depends on their values:
      </p>
      <FlexGrid alternatingRowStep={0} autoGenerateColumns={false} formatItem={onFormatItem} itemsSource={data}>
        <FlexGridColumn binding="country" header="Country"/>
        <FlexGridColumn binding="product" header="Product"/>
        <FlexGridColumn binding="sales" header="Sales" align="center" format="c0"/>
        <FlexGridColumn binding="expenses" header="Expenses" align="center" format="c0"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
