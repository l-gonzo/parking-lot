import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as wjCore from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const controlRef = useRef(null);
    const initialized = useEvent((control) => {
        controlRef.current = control;
        controlRef.current.selectedItem = controlRef.current.itemsSource[0];
    });
    const onSelectedItemChanged = useEvent(() => {
        var btn = document.getElementById("btnRemove");
        if (btn) {
            wjCore.setAttribute(btn, "disabled", controlRef.current.selectedItem ? null : "disabled");
        }
    });
    const onRemoveClick = useEvent(() => {
        var control = controlRef.current;
        if (control.selectedItem) {
            // find the array that contains the item to be removed
            var parent = control.selectedNode.parentNode;
            var arr = parent
                ? parent.dataItem[control.childItemsPath]
                : control.itemsSource;
            // remove the item from the parent collection
            var index = arr.indexOf(control.selectedItem);
            arr.splice(index, 1);
            // refresh the tree
            control.loadTree();
        }
    });
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-4">
          <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" selectedItemChanged={onSelectedItemChanged} initialized={initialized}/>
        </div>
        <div className="col-xs-8">
          <button id="btnRemove" className="btn btn-default" onClick={onRemoveClick}>Remove Selected Node</button>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
