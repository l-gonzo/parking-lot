import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const [tvChkStatus, setTvChkStatus] = useState(null);
    const [checkedItems, setCheckedItems] = useState([]);
    const wjTreeViewControlRef = useRef(null);
    const initTreeView = useEvent((ctl) => {
        wjTreeViewControlRef.current = ctl;
    });
    const onCheckedItemsChanged = () => {
        let items = wjTreeViewControlRef.current.checkedItems, msg = [], li = [];
        if (items.length) {
            for (let i = 0; i < items.length; i++) {
                li.push((<li> {items[i].header} </li>));
            }
            msg.push(<p><b>Checked Items:</b></p>);
            msg.push(<ol>{li}</ol>);
        }
        setTvChkStatus(msg);
    };
    const onCheckAllClick = () => {
        wjTreeViewControlRef.current.checkAllItems(true);
    };
    const onUncheckAllClick = () => {
        wjTreeViewControlRef.current.checkAllItems(false);
    };
    const onSaveStateClick = () => {
        setCheckedItems(wjTreeViewControlRef.current.checkedItems || []);
    };
    const onRestoreStateClick = () => {
        wjTreeViewControlRef.current.checkedItems = checkedItems;
    };
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" showCheckboxes={true} checkedItemsChanged={onCheckedItemsChanged} initialized={initTreeView}/>
      <button id="btnCheckAll" className="btn btn-default" onClick={onCheckAllClick}>
        Check All
      </button>
      <button id="btnUncheckAll" className="btn btn-default" onClick={onUncheckAllClick}>
        Uncheck All
      </button>
      &nbsp;&nbsp;&nbsp;&nbsp;
      <button id="btnSaveState" className="btn btn-default" onClick={onSaveStateClick}>
        Save State
      </button>
      <button id="btnRestoreState" className="btn btn-default" onClick={onRestoreStateClick}>
        Restore State
      </button>
      <div id="tvChkStatus">{tvChkStatus}</div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
