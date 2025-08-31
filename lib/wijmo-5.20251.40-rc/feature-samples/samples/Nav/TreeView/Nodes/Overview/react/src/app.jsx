import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const [scanResult, setScanResult] = useState([]);
    const wjTreeViewControlRef = useRef(null);
    const initTreeView = useEvent((ctl) => {
        wjTreeViewControlRef.current = ctl;
        scan(true);
    });
    const scan = useEvent((visible) => {
        let result = [], cnt = 0;
        if (!wjTreeViewControlRef.current)
            return;
        for (let node = wjTreeViewControlRef.current.nodes[0]; node; node = node.next(visible)) {
            cnt++;
            result.push(<p></p>);
            result.push(<span className="node-info">
        {node.dataItem.header}
        (level: {node.level}, index: {node.index}, isCollapsed: {node.isCollapsed.toString()})
      </span>);
            result.push(<br />);
        }
        setScanResult(result);
    });
    const itemsLoaded = () => {
        scan(true);
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-5">
          <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={initTreeView} loadedItems={itemsLoaded}/>
        </div>
        <div className="col-xs-7">
          <div id="scan" className="btn btn-primary" onClick={() => scan(true)}>
            Scan Visible Nodes
          </div>
          <h4>
            Visible Nodes:
          </h4>
          <div id="result">{scanResult}</div>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
