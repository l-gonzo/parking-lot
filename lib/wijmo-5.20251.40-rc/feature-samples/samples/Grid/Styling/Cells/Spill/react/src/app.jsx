import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { toggleClass } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <FlexGrid alternatingRowStep={0} anchorCursor={true} showMarquee={true} showSelectedHeaders="All" itemsSource={data} formatItem={(s, e) => {
            if (e.panel == s.cells) {
                let spill = e.col < s.columns.length - 1 &&
                    e.cell.innerHTML && !s.getCellData(e.row, e.col + 1);
                toggleClass(e.cell, 'spill', spill);
            }
        }}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
