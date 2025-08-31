import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <wjGrid.FlexGrid showPlaceholders={true} itemsSource={data}>
      <wjGrid.FlexGridColumn binding="id" header="ID" width={50}/>
        <wjGrid.FlexGridColumn binding="country" header="Country" isRequired={false} placeholder="Please input the country"/>
        <wjGrid.FlexGridColumn binding="sales" header="Sales" format="n2" isRequired={false}/>
        <wjGrid.FlexGridColumn binding="expenses" header="Expenses" format="n2"/>
        <wjGrid.FlexGridColumn binding="overdue" header="Overdue" width={160}/>
        </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
