import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid autoSearch={true} isReadOnly={true} selectionMode="ListBox" itemsSource={data}>
        <FlexGridColumn binding="name" header="Country" width="2*"/>
        <FlexGridColumn binding="pop" header="Population (mi)" format="n0,," width="*"/>
        <FlexGridColumn binding="gdp" header="GDP (US$mi/yr)" format="n0" width="*"/>
        <FlexGridColumn binding="pci" header="Income (US$/yr/cap)" format="n0" width="*"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
