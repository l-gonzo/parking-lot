import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeQrCode } from '@mescius/wijmo.react.barcode.common';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>QR code</div>
      <BarcodeQrCode value="https://en.wikipedia.org/wiki/QR_code"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
