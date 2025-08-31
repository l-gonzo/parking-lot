import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjcCore from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
const view = new wjcCore.CollectionView(data, {
    groupDescriptions: [new wjcCore.PropertyGroupDescription('Grand Totals', () => '')]
});
function App() {
    return (<main className="container-fluid">
      <wjGrid.FlexGrid frozenRows={1} itemsSource={view}>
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
