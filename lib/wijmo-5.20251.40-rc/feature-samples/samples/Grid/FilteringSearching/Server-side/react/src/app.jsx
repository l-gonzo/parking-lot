import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjFilter from '@mescius/wijmo.react.grid.filter';
import * as wjcOData from '@mescius/wijmo.odata';
import './app.css';
const view = new wjcOData.ODataCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Customers", {
    filterOnServer: true,
    sortOnServer: true
});
function App() {
    return (<main className="container-fluid">
      <wjGrid.FlexGrid itemsSource={view} isReadOnly={true}>
        <wjFilter.FlexGridFilter defaultFilterType="Condition"/>
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
