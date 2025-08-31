import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <h2>Hover on Cells</h2>
      <div id="hoverCell">
        <wjcGrid.FlexGrid itemsSource={data}/>
      </div>
      <h2>Hover on Rows</h2>
      <div id="hoverRow">
        <wjcGrid.FlexGrid itemsSource={data}/>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
