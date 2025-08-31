import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import { getData } from './data';
function App() {
    const [data, setData] = useState(getData().map((item) => ({ item: item, checked: false })));
    const [checkedItems, setCheckedItems] = useState([]);
    const onCheckedItemsChanged = useEvent((sender) => {
        setCheckedItems(sender.checkedItems);
    });
    const getCheckedItems = useEvent((ctrl) => {
        let items = ctrl.map((checkableItem) => checkableItem.item);
        return JSON.stringify(items);
    });
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-4">
          <wjInput.MultiSelect placeholder="Devices" checkedMemberPath="checked" displayMemberPath="item.name" itemsSource={data} checkedItemsChanged={onCheckedItemsChanged}/>
        </div>
        <div className="col-xs-8">
          <p>
            <b>Checked Items:</b>
          </p>
          {checkedItems.length > 0
            ? (<p>
                {getCheckedItems(checkedItems)}
              </p>)
            : null}
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
