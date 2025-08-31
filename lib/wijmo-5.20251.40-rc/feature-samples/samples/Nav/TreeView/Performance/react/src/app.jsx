import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { TreeView } from '@mescius/wijmo.react.nav';
import { ComboBox } from '@mescius/wijmo.react.input';
import { Globalize } from '@mescius/wijmo';
import './app.css';
function App() {
    const [state, setState] = useState({
        levels: [1, 2, 3],
        nodesPerLevel: [5, 10, 20, 40],
        selectedLevel: 2,
        selectedNodesPerLevel: 5,
        nodeCount: null,
        bindingTime: null
    });
    const treeViewRef = useRef(null);
    const refresh = (show) => {
        let start = Date.now();
        let tree = treeViewRef.current;
        tree.itemsSource = getTreeData(state.selectedNodesPerLevel, state.selectedLevel);
        tree.loadTree(); // force immediate refresh
        setState(Object.assign(Object.assign({}, state), { showBindingMsg: show, nodeCount: Globalize.format(tree.totalItemCount, 'n0'), bindingTime: Globalize.format(Date.now() - start, 'n0') }));
    };
    const getTreeData = (cnt, levels) => {
        var nodes = [];
        for (var i = 0; i < cnt; i++) {
            nodes.push(getNode(0, i, cnt, levels));
        }
        return nodes;
    };
    const getNode = (level, id, cnt, levels) => {
        // create node
        let node = {
            items: [],
            header: "Node " + (level + 1) + "." + (id + 1)
        };
        // create child nodes
        if (level < levels - 1) {
            node.items = [];
            for (var i = 0; i < cnt; i++) {
                node.items.push(getNode(level + 1, i, cnt, levels));
            }
        }
        return node;
    };
    return (<div className="container-fluid">
      <div className="row">
        <div className="col-xs-5">
          <label htmlFor="cmbLevels">Levels:</label>
          <ComboBox id="cmbLevels" itemsSource={state.levels} selectedValue={state.selectedLevel} selectedIndexChanged={(s) => {
            setState((prevState) => (Object.assign(Object.assign({}, prevState), { selectedLevel: s.selectedValue })));
        }}/>
          <br />
          <label htmlFor="cmbNodesPerLevel">Nodes/Level:</label>
          <ComboBox id="cmbNodesPerLevel" itemsSource={state.nodesPerLevel} selectedValue={state.selectedNodesPerLevel} selectedIndexChanged={(s) => {
            setState((prevState) => (Object.assign(Object.assign({}, prevState), { selectedNodesPerLevel: s.selectedValue })));
        }}/>
          <br />
          <label></label>
          <button className="btn btn-primary" onClick={() => refresh(true)}>
            Bind Tree
          </button>
          <div style={state.showBindingMsg ? {} : { display: 'none' }}>
            Bound to <b>{state.nodeCount}</b> items in <b>{state.bindingTime}</b> ms.
          </div>
        </div>
        <div className="col-xs-7">
          <TreeView displayMemberPath="header" childItemsPath="items" initialized={(s) => {
            treeViewRef.current = s;
            refresh(false);
        }}/>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
