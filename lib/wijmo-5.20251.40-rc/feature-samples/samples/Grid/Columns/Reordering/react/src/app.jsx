import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid itemsSource={data}>
        <FlexGridColumn header="ID" binding="id" allowDragging={false}/>
        <FlexGridColumn header="Country" binding="country"/>
        <FlexGridColumn header="Downloads" binding="downloads"/>
        <FlexGridColumn header="Sales" binding="sales"/>
        <FlexGridColumn header="Expenses" binding="expenses"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
