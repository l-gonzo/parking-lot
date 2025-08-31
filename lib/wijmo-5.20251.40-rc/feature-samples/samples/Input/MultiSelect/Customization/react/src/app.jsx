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
    const [checkedItems, setCheckedItems] = useState([]);
    const changeShowSelectAll = (value) => {
        setShowSelectAllCheckbox(value);
    };
    const onCheckedItemsChanged = useEvent((sender) => {
        setCheckedItems(sender.checkedItems);
    });
    return (<div className="container-fluid">
      <p>
        This MultiSelect uses a <b>wjItemTemplate</b> <i>render prop</i> to customize the display
        of the items in the drop-down list.
      </p>
      <div className="row">
        <div className="col-xs-5">
          <div className="form-group">
            <wjInput.MultiSelect displayMemberPath="name" headerPath="name" placeholder="Countries" itemsSource={data} showSelectAllCheckbox={showSelectAllCheckbox} checkedItemsChanged={onCheckedItemsChanged} wjItemTemplate={(context) => (<div className="item">
                  <label><input type="checkbox"/>{context.item.name}</label>
                  <br />
                  <b>{context.item.city}</b> ({context.item.state})<br />
                  {context.item.address}<br />
                  Phone: <b>{context.item.phone}</b><br />
                  Fax: <b>{context.item.fax}</b><br />
                  Website: <a href="{context.item.site}" target="blank">{context.item.site}</a><br />
                </div>)}>
            </wjInput.MultiSelect>
          </div>
          <div className="form-group">
            <label htmlFor="selectAll">Show "Select All" box</label>{' '}
            <input id="selectAll" type="checkbox" defaultChecked={showSelectAllCheckbox} onChange={e => changeShowSelectAll(e.target.checked)}/>
          </div>
        </div>
        <div className="col-xs-7">
          <p>
            <b>Checked Items:</b>
          </p>
          <ul>
            {checkedItems.map((item) => {
            return <li key={item.name}>
                  {item.name}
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
