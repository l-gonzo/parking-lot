import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const controlRef = useRef(null);
    const initialized = useEvent((sender) => {
        controlRef.current = sender;
        controlRef.current.selectedItem = controlRef.current.itemsSource[0];
    });
    const onItemDataClick = () => {
        controlRef.current.selectedNode.refresh({
            header: 'given itemData ' + Date.now(),
            items: [
                { header: 'first child' },
                { header: 'second child' }
            ]
        });
    };
    const onItemSourceClick = () => {
        let node = controlRef.current.selectedNode, arr = node.itemsSource;
        //
        arr[node.index] = {
            header: 'updated itemData ' + Date.now(),
            items: [
                { header: 'first child' },
                { header: 'second child' }
            ]
        };
        //
        node.refresh();
    };
    const onReloadClick = () => {
        controlRef.current.loadTree(true);
        controlRef.current.selectedItem = controlRef.current.itemsSource[0];
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={initialized}/>
        </div>
        <div className="col-xs-6">
          <button className="btn btn-default" onClick={onItemDataClick}>Refresh with given item data</button>
          <br />
          <button className="btn btn-default" onClick={onItemSourceClick}>Refresh with changed itemsSource</button>
          <br />
          <button className="btn btn-default" onClick={onReloadClick}>Re-load the TreeView</button>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
