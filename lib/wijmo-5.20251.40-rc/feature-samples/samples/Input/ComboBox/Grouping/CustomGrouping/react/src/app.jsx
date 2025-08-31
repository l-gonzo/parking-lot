import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
let gdInitial = new wijmo.GroupDescription();
gdInitial.groupNameFromItem = (item) => item[0];
const view = new wijmo.CollectionView(data, {
    sortDescriptions: [''],
    groupDescriptions: [gdInitial],
    currentItem: null
});
function App() {
    const [showGroups, setShowGroups] = useState(true);
    const toggleShowGroups = useEvent(() => {
        setShowGroups(!showGroups);
    });
    return (<main className="container-fluid">
      <label>
        Show Groups
        <input type="checkbox" checked={showGroups} onChange={toggleShowGroups}/>
      </label>
      <div className="row">
        <div className="col-xs-6">
          <h4>ComboBox</h4>
          <wjInput.ComboBox showGroups={showGroups} itemsSource={view}/>
        </div>
        <div className="col-xs-6">
          <h4>ListBox</h4>
          <wjInput.ListBox showGroups={showGroups} itemsSource={view}/>
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
