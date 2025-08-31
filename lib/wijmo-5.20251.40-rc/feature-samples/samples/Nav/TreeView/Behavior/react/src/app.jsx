import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as wjCore from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const treeView = useRef(null);
    const onTreeCollapsedLoadedItems = () => {
        treeView.current.collapseToLevel(0);
    };
    const onTreeExpandedLoadedItems = () => {
        treeView.current.collapseToLevel(100000);
    };
    const initialized = (control) => {
        treeView.current = control;
        var prps = 'allowDragging,autoCollapse,expandOnClick,isAnimated,isReadOnly,showCheckboxes'.split(','), host = document.getElementById('properties'), tpl = '<label><input id="{prop}" type="checkbox"> {prop}</label>';
        prps.forEach((prop) => {
            if (host) {
                const el = wjCore.createElement(tpl.replace(/\{prop\}/g, prop), host);
                const input = el.querySelector('input');
                if (input) {
                    input.checked = treeView.current[prop];
                }
            }
        });
        if (host) {
            host.addEventListener('click', (e) => {
                if (e.target instanceof HTMLInputElement) {
                    treeView.current[e.target.id] = e.target.checked;
                }
            });
        }
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-6">
          <div id="properties"></div>
          <button id="btnCollapse" className="btn btn-default" onClick={onTreeCollapsedLoadedItems}>Collapse All</button>
          <button id="btnExpand" className="btn btn-default" onClick={onTreeExpandedLoadedItems}>Expand All</button>
        </div>
        <div className="col-xs-6">
          <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={initialized}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
