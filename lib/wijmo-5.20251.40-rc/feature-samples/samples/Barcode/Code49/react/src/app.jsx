import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeCode49 } from '@mescius/wijmo.react.barcode.specialized';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>Code49 barcode</div>
      <BarcodeCode49 value="Code49_123" autoWidthZoom={2}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
