import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeGs1DataBarExpandedStacked } from '@mescius/wijmo.react.barcode.composite';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>GS1 DataBar Expanded Stacked barcode</div>
      <BarcodeGs1DataBarExpandedStacked value="(01)00012345678905(10)ABC123"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
