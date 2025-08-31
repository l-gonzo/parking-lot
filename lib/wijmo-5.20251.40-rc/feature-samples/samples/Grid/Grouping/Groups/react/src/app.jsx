import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
const gridData = new wjcCore.CollectionView(data, {
    sortDescriptions: ["country", "product"],
    groupDescriptions: ["country", "product"]
});
const hideColsGridData = new wjcCore.CollectionView(data, {
    sortDescriptions: ["country", "product"],
    groupDescriptions: ["country", "product"]
});
function App() {
    const initializeGrid = useEvent((grid) => {
        setTimeout(() => {
            grid.select(new wjcGrid.CellRange(0, 0), true);
        });
    });
    const initializeHideColsGrid = useEvent((hideColsGrid) => {
        setTimeout(() => {
            hideColsGrid.select(new wjcGrid.CellRange(0, 2), true);
        });
    });
    return (<div className="container-fluid">
      <p>This example groups the data by country and by product:</p>
      <wjGrid.FlexGrid initialized={initializeGrid} itemsSource={gridData}>
      </wjGrid.FlexGrid>
      <p>
        This example groups the data by country and product, and
        hides those columns to achieve a cleaner appearance:
      </p>
      <wjGrid.FlexGrid initialized={initializeHideColsGrid} itemsSource={hideColsGridData}>
        <wjGrid.FlexGridColumn binding="country" header="Country" visible={false}/>
        <wjGrid.FlexGridColumn binding="product" header="Product" visible={false}/>
        <wjGrid.FlexGridColumn binding="downloads" header="Downloads" width="*"/>
        <wjGrid.FlexGridColumn binding="sales" header="Sales" width="*"/>
        <wjGrid.FlexGridColumn binding="expenses" header="Expenses" width="*"/>
      </wjGrid.FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
