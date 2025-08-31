import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const grid = useRef(null);
    const gridInitialized = useEvent((ctl) => {
        grid.current = ctl;
    });
    const handleFreezeRowsClick = () => {
        grid.current.frozenRows = grid.current.frozenRows > 0 ? 0 : 2;
    };
    const handleFreezeColumnsClick = () => {
        grid.current.frozenColumns = grid.current.frozenColumns > 0 ? 0 : 1;
    };
    return (<main className="container-fluid">
      <wjGrid.FlexGrid id="sample-grid" frozenRows={2} frozenColumns={1} itemsSource={data} initialized={gridInitialized}/>
      <div>
        <button onClick={handleFreezeRowsClick} className="btn btn-default">
          Toggle Frozen Rows
        </button>
        <button onClick={handleFreezeColumnsClick} className="btn btn-default">
          Toggle Frozen Columns
        </button>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
