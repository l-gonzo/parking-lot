import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid autoRowHeights={true} autoGenerateColumns={false} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" minWidth={60} isReadOnly={true}/>
        <FlexGridColumn binding="countries" header="Countries" width="*" wordWrap={true}/>
        <FlexGridColumn binding="sales" header="Sales"/>
        <FlexGridColumn binding="expenses" header="Expenses"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
