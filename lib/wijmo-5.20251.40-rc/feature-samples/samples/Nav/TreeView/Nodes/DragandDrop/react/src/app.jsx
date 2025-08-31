import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as WjcNav from '@mescius/wijmo.nav';
import './app.css';
import { data } from './data';
function App() {
    const [allowDragging, setAllowDragging] = useState(true);
    const [allowMultiSelect, setAllowMultiSelect] = useState(false);
    const [allowDraggingParentNodes, setAllowDraggingParentNodes] = useState(true);
    const [allowDroppingIntoEmpty, setAllowDroppingIntoEmpty] = useState(true);
    const onDragStart = useEvent((s, e) => {
        if (e && e.node && e.node.hasChildren) {
            if (!document.getElementById("allowDraggingParentNodes").checked) {
                e.cancel = true; // prevent dragging parent nodes
            }
            else {
                e.node.isCollapsed = true; // collapse parent nodes when dragging
            }
        }
    });
    const onDragOver = useEvent((s, e) => {
        if (!document.getElementById("allowDroppingIntoEmpty").checked &&
            !e.dropTarget.hasChildren &&
            e.position == WjcNav.DropPosition.Into) {
            e.position = WjcNav.DropPosition.Before;
        }
    });
    const onAllowDraggingClick = () => {
        setAllowDragging(!allowDragging);
    };
    const onAllowMultiNodeDraggingClick = () => {
        setAllowMultiSelect(!allowMultiSelect);
    };
    return (<div className="container-fluid">
      <label>
        <input id="allowDragging" type="checkbox" checked={allowDragging} onClick={onAllowDraggingClick}/>
        allow dragging
      </label>
      <br />
      <label>
        <input id="allowMultiNodeDragging" type="checkbox" checked={allowMultiSelect} onClick={onAllowMultiNodeDraggingClick}/>
        allow multi-node dragging
      </label>
      <br />
      <label>
        <input id="allowDraggingParentNodes" type="checkbox" checked={allowDraggingParentNodes} onClick={() => setAllowDraggingParentNodes(!allowDraggingParentNodes)}/>
        allow dragging parent nodes
      </label>
      <br />
      <label>
        <input id="allowDroppingIntoEmpty" type="checkbox" checked={allowDroppingIntoEmpty} onClick={() => setAllowDroppingIntoEmpty(!allowDroppingIntoEmpty)}/>
        allow dropping into empty nodes
      </label>
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" imageMemberPath="img" showCheckboxes={true} allowDragging={allowDragging} allowMultiSelect={allowMultiSelect} dragStart={onDragStart} dragOver={onDragOver}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
