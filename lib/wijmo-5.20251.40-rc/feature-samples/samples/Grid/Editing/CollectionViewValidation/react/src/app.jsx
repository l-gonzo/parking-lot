import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { countries, data } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true}/>
        <FlexGridColumn binding="country" header="Country" isRequired={true} dataMap={countries}/>
        <FlexGridColumn binding="sales" header="Sales"/>
        <FlexGridColumn binding="expenses" header="Expenses"/>
        <FlexGridColumn binding="date" header="Date" isRequired={true} format="M/d/yyyy"/>
        <FlexGridColumn binding="overdue" header="Overdue"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
