import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { DataMatrixVersion } from '@mescius/wijmo.barcode.specialized';
import { BarcodeDataMatrixEcc000 } from '@mescius/wijmo.react.barcode.specialized';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>DataMatrix barcode</div>
      <BarcodeDataMatrixEcc000 value="abcdefghijklmnopqrstuvwxyz1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+" version={DataMatrixVersion.Ecc100}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
