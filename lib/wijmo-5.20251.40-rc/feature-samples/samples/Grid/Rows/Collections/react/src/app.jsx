import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
function App() {
    const initializeGrid = useEvent((flex) => {
        flex.columnHeaders.rows.push(new wjGrid.Row()); // add a header row
        flex.columnFooters.rows.push(new wjGrid.Row()); // add a footer row
        flex.bottomLeftCells.setCellData(0, 0, 'x'); // show some data on the first cell
    });
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid initialized={initializeGrid} itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
