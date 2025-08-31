import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const [newNodeContent, setNewNodeContent] = useState('My New Node');
    const controlRef = useRef(null);
    const onFirstClick = () => {
        var control = controlRef.current;
        var newItem = { header: document.getElementById("theInput").value }, node = control.selectedNode;
        if (node) {
            control.selectedNode = node.addChildNode(0, newItem);
        }
        else {
            control.selectedNode = control.addChildNode(0, newItem);
        }
    };
    const onLastClick = () => {
        var control = controlRef.current;
        var newItem = { header: document.getElementById("theInput").value }, node = control.selectedNode;
        if (node) {
            var index = node.nodes ? node.nodes.length : 0;
            control.selectedNode = node.addChildNode(index, newItem);
        }
        else {
            var index = control.nodes ? control.nodes.length : 0;
            control.selectedNode = control.addChildNode(index, newItem);
        }
    };
    const onNoSelClick = () => {
        controlRef.current.selectedNode = null;
    };
    const initialized = useEvent((control) => {
        controlRef.current = control;
        controlRef.current.selectedItem = control.itemsSource[0];
    });
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-5">
          <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={initialized}/>
        </div>
        <div className="col-xs-7">
          <p>
            New Node Content:
            <input className="form-control" id="theInput" value={newNodeContent} onChange={(e) => setNewNodeContent(e.target.value)}/>
          </p>
          <p>
            Add Node:
            <button id="btnFirst" className="btn btn-default" onClick={onFirstClick}>First Child</button>
            <button id="btnLast" className="btn btn-default" onClick={onLastClick}>Last Child</button>
          </p>
          <p>
            <button id="btnNoSel" className="btn btn-default" onClick={onNoSelClick}>Remove Selection</button>
          </p>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
