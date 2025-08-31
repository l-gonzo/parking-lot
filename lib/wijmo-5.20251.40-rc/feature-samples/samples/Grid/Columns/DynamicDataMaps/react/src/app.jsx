import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { countryMap, cityMap, data } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid autoGenerateColumns={false} itemsSource={data}>
        <FlexGridColumn header="Country" binding="country" dataMap={countryMap}/>
        <FlexGridColumn header="City" binding="city" dataMap={cityMap}/>
        <FlexGridColumn header="Downloads" binding="downloads" format="n0"/>
        <FlexGridColumn header="Sales" binding="sales" format="n0"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
