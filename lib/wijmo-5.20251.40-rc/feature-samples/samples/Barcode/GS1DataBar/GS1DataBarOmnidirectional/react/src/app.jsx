import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeGs1DataBarOmnidirectional } from '@mescius/wijmo.react.barcode.composite';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>GS1 DataBar Omnidirectional barcode</div>
      <BarcodeGs1DataBarOmnidirectional value="(01)20012345678909"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
