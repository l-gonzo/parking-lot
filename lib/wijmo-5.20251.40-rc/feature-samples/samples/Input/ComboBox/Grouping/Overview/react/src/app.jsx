import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { getData, getCountryCode } from './data';
function App() {
    const [data, setData] = useState(getData());
    const [formatGroupHeaders, setFormatGroupHeaders] = useState(true);
    const [showGroups, setShowGroups] = useState(true);
    const [showCheckBoxes, setShowCheckBoxes] = useState(false);
    useEffect(() => {
        data.refresh();
    }, [formatGroupHeaders]);
    const formatGroupHeader = useEvent((sender, e) => {
        if (formatGroupHeaders && e.index < 0 && e.data instanceof wijmo.CollectionViewGroup) {
            let group = e.data, code = getCountryCode(group.name);
            //
            if (code) {
                e.item.innerHTML = `<span class="flag-icon flag-icon-${code}"></span> ${group.name}`;
            }
        }
    });
    const updateFormatGroupHeaderStatus = useEvent((e) => {
        setFormatGroupHeaders(e.target.checked);
    });
    const updateShowGroupsStatus = useEvent((e) => {
        setShowGroups(e.target.checked);
    });
    const updateShowCheckboxesStatus = useEvent((e) => {
        setShowCheckBoxes(e.target.checked);
    });
    return (<main className="container-fluid">
      <label>
        Show Groups
        <input id="showGroups" type="checkbox" onChange={updateShowGroupsStatus} defaultChecked={showGroups}/>
      </label>
      <label>
        Format Group Headers
        <input id="formatItem" type="checkbox" onChange={updateFormatGroupHeaderStatus} defaultChecked={formatGroupHeaders}/>
      </label>
      <label>
        Show Checkboxes
        <input id="checkBoxes" type="checkbox" onChange={updateShowCheckboxesStatus} defaultChecked={showCheckBoxes}/>
      </label>
      <div className="row">
        <div className="col-xs-6">
          <h4>ComboBox</h4>
          <wjInput.ComboBox showGroups={showGroups} formatItem={formatGroupHeader} displayMemberPath="city" itemsSource={data}/>
        </div>
        <div className="col-xs-6">
          <h4>ListBox</h4>
          <wjInput.ListBox showGroups={showGroups} formatItem={formatGroupHeader} displayMemberPath="city" checkedMemberPath={showCheckBoxes ? 'checked' : ''} itemsSource={data}/>
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
