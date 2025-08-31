import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data, anotherData } from './data';
function App() {
    const [allowDrag1, setAllowDrag1] = useState(true);
    const [allowDrag2, setAllowDrag2] = useState(true);
    const onDragOverBetweenTrees = useEvent((s, e) => {
        var t1 = e.dragSource.treeView;
        var t2 = e.dropTarget.treeView;
        //
        // prevent dragging within trees
        if (t1 == t2 && !document.getElementById("dragWithin").checked) {
            e.cancel = true;
        }
        //
        // allow dragging between trees
        if (t1 != t2 && document.getElementById("dragBetween").checked) {
            e.cancel = false;
        }
    });
    return (<div className="container-fluid">
      <label>
        <input id="dragWithin" type="checkbox" checked={allowDrag1} onClick={() => setAllowDrag1(!allowDrag1)}/>
        allow dragging within trees
      </label>
      <br />
      <label>
        <input id="dragBetween" type="checkbox" checked={allowDrag2} onClick={() => setAllowDrag2(!allowDrag2)}/>
        allow dragging between trees
      </label>
      <div className="row">
        <div className="col-xs-6">
          <wjNav.TreeView className="short-tree" itemsSource={data} displayMemberPath="header" childItemsPath="items" allowDragging={true} dragOver={onDragOverBetweenTrees}/>
        </div>
        <div className="col-xs-6">
          <wjNav.TreeView className="short-tree" itemsSource={anotherData} displayMemberPath="header" childItemsPath="items" allowDragging={true} dragOver={onDragOverBetweenTrees}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
