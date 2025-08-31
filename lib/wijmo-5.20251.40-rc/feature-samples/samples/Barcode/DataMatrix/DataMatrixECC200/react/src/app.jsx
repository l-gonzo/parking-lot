import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeDataMatrixEcc200 } from '@mescius/wijmo.react.barcode.specialized';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>DataMatrix barcode</div>
      <BarcodeDataMatrixEcc200 value="abcdefghijklmnopqrstuvwxyz1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
