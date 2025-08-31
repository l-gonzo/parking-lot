import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theAutoComplete">AutoComplete:</label>
        <wjInput.AutoComplete id="theAutoComplete" displayMemberPath="country" itemsSource={data}/>
      </div>
      <div className="form-group">
        <label htmlFor="theCombo">ComboBox:</label>
        <wjInput.ComboBox id="theCombo" displayMemberPath="country" itemsSource={data}/>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
