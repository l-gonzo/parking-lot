import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import { ODataCollectionView } from '@mescius/wijmo.odata';
import { CollectionViewNavigator } from '@mescius/wijmo.react.input';
import { FlexGrid } from '@mescius/wijmo.react.grid';
function App() {
    const [data, setData] = useState();
    const initializeGrid = useEvent((flex) => {
        var url = 'https://services.odata.org/Northwind/Northwind.svc';
        var view = new ODataCollectionView(url, 'Customers', {
            pageSize: 6,
            pageOnServer: true,
            sortOnServer: true
        });
        setData(view);
    });
    return (<main className="container-fluid">
      <CollectionViewNavigator byPage={true} headerFormat="Page {currentPage:n0} of {pageCount:n0}" cv={data}/>
      <FlexGrid isReadOnly={true} alternatingRowStep={0} headersVisibility="Column" itemsSource={data} initialized={initializeGrid}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
