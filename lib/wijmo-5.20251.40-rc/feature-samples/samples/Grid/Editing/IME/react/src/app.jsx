import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid imeEnabled={true} itemsSource={data}>
        <FlexGridColumn binding="id" header="#" width={50} isReadOnly={true}/>
        <FlexGridColumn binding="en" header="English" isRequired={true}/>
        <FlexGridColumn binding="ja" header="Japanese"/>
        <FlexGridColumn binding="pop" header="Pop (tho)" format="n0,"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
