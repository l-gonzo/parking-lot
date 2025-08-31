import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import './app.css';
import { data } from './data';
function App() {
    const [groupMultirow, setGroupMultirow] = useState();
    const onShowGroupClick = (target) => {
        groupMultirow.showGroups = target.checked;
    };
    const onCollapseClick = () => {
        groupMultirow.collapseGroupsToLevel(0);
    };
    const onExpandClick = () => {
        groupMultirow.collapseGroupsToLevel(10);
    };
    const initialized = useEvent((groupMultirow) => {
        setGroupMultirow(groupMultirow);
    });
    return (<div className="container-fluid">
      <wjGrid.MultiRow itemsSource={data.groupedOrders} layoutDefinition={data.ldThreeLines} groupHeaderFormat="{name}: <b>{value} </b>({count:n0} items)" initialized={initialized}/>

      <button className="btn" onClick={onCollapseClick}>Collapse All</button>
      <button className="btn" onClick={onExpandClick}>Expand All</button>
      <label>
        <input type="checkbox" defaultChecked={true} onClick={e => onShowGroupClick(e.target)}/>
        Show Groups
      </label>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
