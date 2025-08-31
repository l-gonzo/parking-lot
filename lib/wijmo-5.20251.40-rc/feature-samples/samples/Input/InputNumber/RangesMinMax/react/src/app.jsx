import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
function App() {
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theInputNumber">Guests</label>
        <wjInput.InputNumber id="theInputNumber" format="n0" value={1} min={1} max={5} step={1}/>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
