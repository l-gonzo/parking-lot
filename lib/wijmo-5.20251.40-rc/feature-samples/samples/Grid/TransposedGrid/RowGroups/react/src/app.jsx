import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import '@mescius/wijmo.touch';
import { TransposedGrid } from '@mescius/wijmo.react.grid.transposed';
import './app.css';
import { data, rowGroups1, rowGroups2 } from './data';
function App() {
    const [animated, setAnimated] = useState(true);
    const [rowGroups, setRowGroups] = useState(rowGroups1);
    return (<div className="container-fluid">
      <label>
        Collapse/Expand Animation{' '}
        <input type="checkbox" checked={animated} onChange={e => {
            setAnimated(!animated);
        }}/>
      </label>
      <button id="toggle" className="btn btn-primary" onClick={e => {
            setRowGroups(rowGroups == rowGroups1 ? rowGroups2 : rowGroups1);
        }}>
        Toggle Row Groups
      </button>
      <div className={animated ? 'animated' : undefined}>
        <TransposedGrid showSelectedHeaders="Row" alternatingRowStep={0} showMarquee={true} autoGenerateRows={false} rowGroups={rowGroups} itemsSource={data}/>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
