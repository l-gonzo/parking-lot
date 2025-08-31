import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
function App() {
    const [tax, setTax] = useState(0.085);
    const selectedTaxChanged = useEvent((sender) => {
        if (sender.selectedValue) {
            setTax(sender.selectedValue);
        }
    });
    return (<div className="container-fluid">
      <wjInput.Menu header='Tax' value={tax} itemClicked={selectedTaxChanged}>
        <wjInput.MenuItem value={0}>Exempt</wjInput.MenuItem>
        <wjInput.MenuItem value={0.01}>1%</wjInput.MenuItem>
        <wjInput.MenuItem value={0.05}>5%</wjInput.MenuItem>
        <wjInput.MenuItem value={0.085}>8.5%</wjInput.MenuItem>
        <wjInput.MenuItem value={0.10}>10%</wjInput.MenuItem>
        <wjInput.MenuItem value={0.20}>20%</wjInput.MenuItem>
      </wjInput.Menu>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
