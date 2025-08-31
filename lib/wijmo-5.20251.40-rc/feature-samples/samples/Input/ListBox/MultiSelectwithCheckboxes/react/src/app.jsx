import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [checkedItems, setCheckedItems] = useState([]);
    const onCheckedItemChanged = useEvent((sender) => {
        setCheckedItems(sender.checkedItems);
    });
    return (<main className="container-fluid">
      <div className="row">
        <div className="col-xs-5">
          <wjInput.ListBox displayMemberPath="country" checkedMemberPath="selected" checkedItemsChanged={onCheckedItemChanged} itemsSource={data}>
          </wjInput.ListBox>
        </div>
        <div className="col-xs-7">
          <p>
            <b>Checked Items:</b>
          </p>
          <ul>
            {checkedItems.map(function (item) {
            return <li key={item.id}>
                  {item.country}
                </li>;
        })}
          </ul>
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
