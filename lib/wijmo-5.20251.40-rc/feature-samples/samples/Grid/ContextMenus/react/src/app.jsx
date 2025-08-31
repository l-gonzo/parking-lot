import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
import { FlexGridContextMenu } from './flex-grid-context-menu';
function App() {
    return (<div className="container-fluid">
      <FlexGrid showMarquee={true} allowSorting='MultiColumn' itemsSource={data} initialized={(grid) => new FlexGridContextMenu(grid)}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
