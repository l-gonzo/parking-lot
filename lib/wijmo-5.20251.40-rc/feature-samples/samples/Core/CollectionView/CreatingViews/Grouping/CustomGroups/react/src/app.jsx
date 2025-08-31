import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
// create GroupDescription to group by initial
let gdInitial = new wijmo.GroupDescription();
gdInitial.groupNameFromItem = item => item[0];
const view = new wijmo.CollectionView(data, {
    sortDescriptions: [''],
    groupDescriptions: [gdInitial],
    currentItem: null
});
function App() {
    const [showGroups, setShowGroups] = useState(true);
    const updateShowGroupsStatus = (target) => {
        setShowGroups(target.checked);
    };
    return (<div className="container-fluid">
      <div className="form-check">
        <label htmlFor="showGroups" className="form-check-label">Show Groups</label>
        <input id="showGroups" className="form-check-input" type="checkbox" defaultChecked={true} onChange={e => { updateShowGroupsStatus(e.target); }}/>
      </div>

      <div className="row">
        <div className="col-xs-6">
          <h4>
            ComboBox:
          </h4>
          <wjInput.ComboBox itemsSource={view} showGroups={showGroups}/>
        </div>
        <div className="col-xs-6">
          <h4>
            ListBox:
          </h4>
          <wjInput.ListBox itemsSource={view} showGroups={showGroups}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
