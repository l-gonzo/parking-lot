import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import { RestCollectionViewOData } from './rest-collection-view-odata';
import { CollectionViewNavigator } from '@mescius/wijmo.react.input';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { FlexGridFilter } from '@mescius/wijmo.react.grid.filter';
import './app.css';
const urlOData = 'https://services.odata.org/V4/Northwind/Northwind.svc';
const fields = 'CustomerID,CompanyName,ContactName,ContactTitle,Address,City,Region,PostalCode,Country,Phone,Fax'.split(',');
const view = new RestCollectionViewOData(urlOData, 'Customers', {
    fields: fields,
    pageSize: 8,
    sortDescriptions: ['CustomerID']
});
function App() {
    const [update, setUpdate] = useState(0);
    return (<div className="container-fluid">
      <label>
        Paging{' '}
        <input id="paging" type="checkbox" checked={view.pageSize > 0} onChange={e => {
            view.pageSize = view.pageSize == 0 ? 8 : 0;
            setUpdate(new Date().getTime());
        }}>
        </input>
      </label>
      <br />
      <CollectionViewNavigator cv={view} byPage={true}/>
      <FlexGrid isReadOnly={true} showMarquee={true} selectionMode='MultiRange' deferResizing={true} alternatingRowStep={0} itemsSource={view} initialized={(s) => s.topLeftCells.columns[0].cellTemplate = ($) => $.text || ($.row.index + 1).toString()}>
        <FlexGridFilter />
      </FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
