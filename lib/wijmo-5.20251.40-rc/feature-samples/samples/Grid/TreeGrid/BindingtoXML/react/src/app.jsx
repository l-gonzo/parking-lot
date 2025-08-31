import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid itemsSource={data} headersVisibility="Column" childItemsPath="products" treeIndent={25}>
        <wjcGrid.FlexGridColumn binding="name" header="Name" width="3*"/>
        <wjcGrid.FlexGridColumn binding="id" header="ID" dataType="String" width="*"/>
        <wjcGrid.FlexGridColumn binding="price" header="Unit Price" format="n2" dataType="Number" width="*"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
