import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjInput from '@mescius/wijmo.react.input';
import { data } from './data';
function App() {
    const [selectedItems, setSelectedItems] = useState([]);
    const onSelectedItemsChanged = (sender) => {
        setSelectedItems([...sender.selectedItems]);
    };
    const initAc = (control) => {
        control.selectedIndex = -1;
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <wjInput.MultiAutoComplete placeholder="Select some countries" displayMemberPath="country" itemsSource={data} selectedItemsChanged={onSelectedItemsChanged} initialized={initAc}/>
        </div>
        <div className="col-xs-6">
          <p>
            <b>Selected Items:</b>
          </p>
          <ul>
            {selectedItems.map(function (item, index) {
            return <li key={index}>
                {item.country}
              </li>;
        })}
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
