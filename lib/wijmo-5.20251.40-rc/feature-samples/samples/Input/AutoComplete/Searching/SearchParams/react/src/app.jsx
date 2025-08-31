import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [delay, setDelay] = useState(500);
    const [minLength, setMinLength] = useState(2);
    const [maxItems, setMaxItems] = useState(6);
    const changeDelay = (value) => {
        setDelay(value);
    };
    const changeMinLength = (value) => {
        setMinLength(value);
    };
    const changeMaxItems = (value) => {
        setMaxItems(value);
    };
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="delay">delay:</label>
        <wjInput.InputNumber id="delay" value={delay} min={0} max={1500} step={100} valueChanged={(s) => changeDelay(s.value === null ? delay : s.value)}/>
      </div>
      <div className="form-group">
        <label htmlFor="minLength">minLength:</label>
        <wjInput.InputNumber id="minLength" value={minLength} min={1} max={100} step={1} valueChanged={(s) => changeMinLength(s.value || minLength)}/>
      </div>
      <div className="form-group">
        <label htmlFor="maxItems">maxItems:</label>
        <wjInput.InputNumber id="maxItems" value={maxItems} min={1} max={12} step={1} valueChanged={(s) => changeMaxItems(s.value || maxItems)}/>
      </div>
      <div className="form-group">
        <label htmlFor="theAutoComplete">AutoComplete:</label>
        <wjInput.AutoComplete id="theAutoComplete" displayMemberPath="country" delay={delay} maxItems={maxItems} minLength={minLength} searchMemberPath="country,continent" itemsSource={data}/>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
