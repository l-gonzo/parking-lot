import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const [grid, setGrid] = useState({
        data,
        frozenRows: 2,
        frozenColumns: 1
    });
    const gridRef = useRef(null);
    const gridInitialized = useEvent((sender) => {
        gridRef.current = sender;
    });
    const freezeRows = () => {
        gridRef.current.frozenRows = gridRef.current.frozenRows > 0 ? 0 : 2;
    };
    const freezeColumns = () => {
        gridRef.current.frozenColumns = gridRef.current.frozenColumns > 0 ? 0 : 1;
    };
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid id="sample-grid" frozenRows={grid.frozenRows} frozenColumns={grid.frozenColumns} itemsSource={grid.data} initialized={gridInitialized}/>
      <div>
        <button onClick={freezeRows} className="btn btn-default">
          Toggle Frozen Rows
        </button>
        <button onClick={freezeColumns} className="btn btn-default">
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
