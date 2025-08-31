import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeJapanesePostal } from '@mescius/wijmo.react.barcode.specialized';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>Japanese Postal barcode</div>
      <BarcodeJapanesePostal value="6540123789-A-K-Z"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
