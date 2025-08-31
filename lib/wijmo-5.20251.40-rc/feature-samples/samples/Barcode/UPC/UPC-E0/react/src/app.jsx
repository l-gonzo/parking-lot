import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeUpcE0 } from '@mescius/wijmo.react.barcode.common';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>UPC-E0 barcode</div>
      <BarcodeUpcE0 value="012345"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
