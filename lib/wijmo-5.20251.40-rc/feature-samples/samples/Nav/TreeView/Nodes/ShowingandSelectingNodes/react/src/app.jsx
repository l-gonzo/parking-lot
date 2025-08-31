import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const [theItem, setTheItem] = useState(null);
    const [theNode, setTheNode] = useState(null);
    const initTreeView = useEvent((ctl) => {
        let item = findItem(ctl.itemsSource, 'Work Table');
        setTheItem(item);
        setTheNode(ctl.getNode(item));
    });
    const onShowNode = () => {
        theNode.ensureVisible();
    };
    const onSelectNode = () => {
        theNode.select();
    };
    const findItem = (items, text) => {
        var node = null;
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            if (item.header == text) {
                return item;
            }
            if (item.items) {
                item = findItem(item.items, text);
                if (item) {
                    return item;
                }
            }
        }
        return null; //  not found
    };
    return (<div className="container-fluid">
      <button id="btnShow" className="btn btn-primary" onClick={onShowNode}>
        Show 'Work Table' Node
      </button>
      &nbsp;
      <button id="btnSelect" className="btn btn-primary" onClick={onSelectNode}>
        Select 'Work Table' Node
      </button>
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={initTreeView}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
