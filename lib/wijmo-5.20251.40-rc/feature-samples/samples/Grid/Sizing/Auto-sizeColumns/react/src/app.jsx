import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid autoGenerateColumns={false} allowResizing="None" initialized={(s) => s.autoSizeColumns()} loadedRows={(s) => s.autoSizeColumns()} rowEditEnded={(s) => s.autoSizeColumns()} cellEditEnded={(s, e) => s.autoSizeColumn(e.col)} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" minWidth={60} isReadOnly={true}/>
        <FlexGridColumn binding="countries" header="Countries"/>
        <FlexGridColumn binding="sales" header="Sales" minWidth={80}/>
        <FlexGridColumn binding="expenses" header="Expenses" minWidth={80}/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
