import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeCode39 } from '@mescius/wijmo.react.barcode.common';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>Code39 barcode</div>
      <BarcodeCode39 value="A1312BCV" autoWidthZoom={2}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
