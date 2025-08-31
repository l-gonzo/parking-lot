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
    const onDisableNodeClick = () => {
        var nd = controlRef.current.selectedNode;
        if (nd) {
            nd.isDisabled = true;
        }
    };
    const onEnableAllNodes = () => {
        for (var nd = controlRef.current.getFirstNode(); nd; nd = nd.next()) {
            nd.isDisabled = false;
        }
    };
    const initialized = useEvent((control) => {
        controlRef.current = control;
    });
    return (<div className="container-fluid">
      <button id="btnDisableNode" className="btn btn-default" onClick={onDisableNodeClick}>
        Disable Selected Node
      </button>
      <button id="btnEnableAllNodes" className="btn btn-default" onClick={onEnableAllNodes}>
        Enable All Nodes
      </button>
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={initialized}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
