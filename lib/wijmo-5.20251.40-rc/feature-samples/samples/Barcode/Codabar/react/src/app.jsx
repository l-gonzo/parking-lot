import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeCodabar } from '@mescius/wijmo.react.barcode.common';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>Codabar barcode</div>
      <BarcodeCodabar value="A15126893B" autoWidthZoom={2}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
