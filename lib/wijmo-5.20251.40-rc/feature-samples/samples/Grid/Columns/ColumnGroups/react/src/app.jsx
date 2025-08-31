import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState, useRef } from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { colGroups1, colGroups2, data } from './data';
function App() {
    const [animated, setAnimated] = useState(true);
    const gridRef = useRef(null);
    return (<main className="container-fluid">
      <label>
        Collapse/Expand Animation{' '}
        <input type="checkbox" checked={animated} onChange={() => setAnimated(!animated)}/>
      </label>
      <button id="toggle" className="btn btn-primary" onClick={() => {
            const cols = gridRef.current.control.columnGroups;
            gridRef.current.control.columnGroups = cols == colGroups1 ? colGroups2 : colGroups1;
        }}>
        Toggle Column Groups
      </button>
      <div className={animated ? 'animated' : ''}>
        <FlexGrid ref={gridRef} initialized={(grid) => grid.columnGroups = colGroups1} headersVisibility="Column" alternatingRowStep={0} showMarquee={true} showSelectedHeaders="All" autoGenerateColumns={false} itemsSource={data}/>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
