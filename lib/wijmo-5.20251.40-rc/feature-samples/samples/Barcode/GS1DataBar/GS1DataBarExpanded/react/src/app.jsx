import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import { BarcodeGs1DataBarExpanded } from '@mescius/wijmo.react.barcode.composite';
import './app.css';
function App() {
    return (<div className="container-fluid">
      <div>GS1 DataBar Expanded barcode</div>
      <BarcodeGs1DataBarExpanded value="(01)00012345678905(10)ABC123" autoWidthZoom={2}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
