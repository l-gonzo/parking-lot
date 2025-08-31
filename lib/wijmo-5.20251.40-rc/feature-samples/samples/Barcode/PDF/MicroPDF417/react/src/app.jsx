import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeMicroPdf417 } from '@mescius/wijmo.react.barcode.composite';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>MicroPDF417 barcode</div>
      <BarcodeMicroPdf417 value="This is a MicroPDF417 barcode"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
