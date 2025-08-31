import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
const view = new wjCore.CollectionView(data, {
    sortDescriptions: ["country", "active"]
});
function App() {
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid itemsSource={view} allowMerging="Cells" isReadOnly={true} alternatingRowStep={0}>
        <wjcGrid.FlexGridColumn binding="country" header="Country" allowMerging={true}/>
        <wjcGrid.FlexGridColumn binding="sales" header="Sales" format="n2"/>
        <wjcGrid.FlexGridColumn binding="expenses" header="Expenses" format="n2"/>
        <wjcGrid.FlexGridColumn binding="active" header="Active" allowMerging={true}/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
