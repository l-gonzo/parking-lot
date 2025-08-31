import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <p>
        This grid allows users to pin individual columns,
        changing the column order if necessary:
      </p>
      <FlexGrid allowPinning="SingleColumn" frozenColumns={1} itemsSource={data}/>
      <p>
        This grid allows users to pin column ranges,
        so the column order doesn't change:
      </p>
      <FlexGrid allowPinning="ColumnRange" frozenColumns={1} itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
