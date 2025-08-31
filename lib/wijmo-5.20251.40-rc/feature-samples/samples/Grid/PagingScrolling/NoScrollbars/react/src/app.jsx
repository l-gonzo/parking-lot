import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const flexRef = useRef(null);
    const initializeGrid = useEvent((flex) => {
        flexRef.current = flex;
        flex.hostElement.addEventListener('wheel', (e) => {
            let root = flex.hostElement.querySelector('[wj-part="root"]');
            if (root) {
                root.scrollTop += 32 * (e.deltaY < 0 ? -1 : +1);
                e.preventDefault();
            }
        });
    });
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid className="no-scrollbars" itemsSource={data} initialized={initializeGrid}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
