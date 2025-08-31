import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeItf14 } from '@mescius/wijmo.react.barcode.specialized';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>ITF-14 barcode</div>
      <BarcodeItf14 value="98765432109213"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
