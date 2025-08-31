import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const firstGridInitial = useEvent((grid) => {
        grid.rowHeaders.columns.push(new wjcGrid.Column());
    });
    const secondGridInitial = useEvent((grid) => {
        grid.rowHeaders.columns.splice(0, 1);
    });
    return (<main className="container-fluid">
      <wjGrid.FlexGrid initialized={firstGridInitial} itemsSource={data}/>
      <p>
        And this grid has no fixed columns and a custom set of scrollable
        columns:
      </p>
      <wjGrid.FlexGrid initialized={secondGridInitial} itemsSource={data}>
        <wjGrid.FlexGridColumn header="Country" binding="country"/>
        <wjGrid.FlexGridColumn header="Sales" binding="sales"/>
        <wjGrid.FlexGridColumn header="Expenses" binding="expenses"/>
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
