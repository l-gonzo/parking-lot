import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import './app.css';
import { data } from './data';
function App() {
    return (<div className="container-fluid">
      <wjGrid.MultiRow className="multirow-css" itemsSource={data.orders} layoutDefinition={data.ldThreeLines}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
