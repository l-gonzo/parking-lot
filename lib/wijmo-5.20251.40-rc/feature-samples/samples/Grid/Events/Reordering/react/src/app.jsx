import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const theColumnRef = useRef(null);
    const flexInitialized = useEvent((flexgrid) => {
        flexgrid.draggingColumn.addHandler((s, e) => {
            theColumnRef.current = s.columns[e.col].binding;
        });
        flexgrid.draggingColumnOver.addHandler((s, e) => {
            if (theColumnRef.current == "country") {
                if (e.col == 0 || e.col == s.columns.length - 1) {
                    e.cancel = true;
                }
            }
        });
    });
    return (<main className="container-fluid">
      <p>
        For example, the grid below does not allow dragging
        the 'country' column to the last or first positions:
      </p>
      <wjGrid.FlexGrid initialized={flexInitialized} itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
