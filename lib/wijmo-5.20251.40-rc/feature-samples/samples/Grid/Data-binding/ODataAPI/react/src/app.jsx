import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import { ODataCollectionView } from '@mescius/wijmo.odata';
import * as wjFilter from '@mescius/wijmo.react.grid.filter';
import './app.css';
const customers = new ODataCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Customers", {
    sortOnServer: true,
    filterOnServer: true
});
function App() {
    const [itemCount, setItemCount] = useState('');
    const flexInitialized = useEvent((flexgrid) => {
        flexgrid.loadedRows.addHandler(() => {
            setItemCount(flexgrid.rows.length + " items");
        });
    });
    return (<main className="container-fluid">
      <p>{itemCount}</p>
      <wjGrid.FlexGrid itemsSource={customers} isReadOnly={true} initialized={flexInitialized}>
        <wjFilter.FlexGridFilter />
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
