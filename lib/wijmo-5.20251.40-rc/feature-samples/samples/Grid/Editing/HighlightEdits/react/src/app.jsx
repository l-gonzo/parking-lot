import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
import { EditHighlighter } from './edit-highlighter';
function App() {
    // create EditHighlighter and attach it to the grid
    const initializeGrid = useEvent((grid) => {
        new EditHighlighter(grid, 'cell-changed');
    });
    return (<main className="container-fluid">
      <FlexGrid itemsSource={data} initialized={initializeGrid}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
