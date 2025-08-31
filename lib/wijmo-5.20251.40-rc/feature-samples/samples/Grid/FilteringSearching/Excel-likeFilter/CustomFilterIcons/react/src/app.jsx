import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjFilter from '@mescius/wijmo.react.grid.filter';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <h3>Custom Icons</h3>
      <wjGrid.FlexGrid className="custom-icons" itemsSource={data}>
        <wjFilter.FlexGridFilter />
      </wjGrid.FlexGrid>
      <h3>Custom Colors</h3>
      <wjGrid.FlexGrid className="custom-colors" itemsSource={data}>
        <wjFilter.FlexGridFilter />
      </wjGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
