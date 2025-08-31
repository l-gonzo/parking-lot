import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data, dataMap } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid showMarquee={true} itemsSource={data}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true}/>
        <FlexGridColumn binding="country" header="AutoComplete" dataMap={dataMap} dataMapEditor="AutoComplete"/>
        <FlexGridColumn binding="country" header="DropDownList" dataMap={dataMap} dataMapEditor="DropDownList"/>
        <FlexGridColumn binding="country" header="Menu" dataMap={dataMap} dataMapEditor="Menu"/>
        <FlexGridColumn binding="country" header="RadioButtons" dataMap={dataMap} dataMapEditor="RadioButtons" width={300} align="center"/>
        <FlexGridColumn binding="active" header="Active"/>
        <FlexGridColumn binding="downloads" header="Downloads"/>
        <FlexGridColumn binding="sales" header="Sales"/>
        <FlexGridColumn binding="expenses" header="Expenses"/>
      </FlexGrid>
    </main>);
}
;
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
