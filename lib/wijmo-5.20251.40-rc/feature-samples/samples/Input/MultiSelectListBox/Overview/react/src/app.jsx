import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [showSelectAllCheckbox, setShowSelectAllCheckbox] = useState(false);
    const [showFilterInput, setShowFilterInput] = useState(true);
    const [checkedItems, setCheckedItems] = useState([]);
    const renderCheckdItem = useEvent((item, index) => {
        return <li key={index}>{item.country}</li>;
    });
    const onCheckedItemsChanged = useEvent((sender) => {
        setCheckedItems(sender.checkedItems);
    });
    const changeShowSelectAll = (event) => {
        setShowSelectAllCheckbox(event.target.checked);
    };
    const changeShowFilterInput = (event) => {
        setShowFilterInput(event.target.checked);
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <div className="form-group">
            <wjInput.MultiSelectListBox itemsSource={data} displayMemberPath="country" showSelectAllCheckbox={showSelectAllCheckbox} showFilterInput={showFilterInput} checkedItemsChanged={onCheckedItemsChanged}/>
          </div>
          <div className="form-group">
            <label>
              Show "Select All" box
              <input type="checkbox" checked={showSelectAllCheckbox} onChange={changeShowSelectAll}/>
            </label>
          </div>
          <div className="form-group">
            <label>
              Show "Filter" input
              <input type="checkbox" checked={showFilterInput} onChange={changeShowFilterInput}/>
            </label>
          </div>
        </div>
        <div className="col-xs-6">
          <p>
            <b>Checked Items:</b>
          </p>
          <ul>
            {checkedItems.map(renderCheckdItem)}
          </ul>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
