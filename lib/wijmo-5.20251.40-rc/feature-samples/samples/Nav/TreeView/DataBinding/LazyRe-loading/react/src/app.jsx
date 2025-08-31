import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as wjCore from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const lazyLoadFunction = useEvent((node, callback) => {
        setTimeout(function () {
            var result = getLazyData();
            callback(result);
        }, 1000);
    });
    const getLazyData = () => {
        var creationTime = wjCore.Globalize.format(new Date(), "hh:mm:ss");
        var emptyArray = [];
        return [
            { header: "Empty Node at: " + creationTime },
            {
                header: "Node with child nodes at: " + creationTime,
                items: [{ header: "hello" }, { header: "world" }]
            },
            {
                header: "Lazy node <i>(reload when opening)</i>",
                items: emptyArray,
                reload: true
            }
        ];
    };
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" isContentHtml={true} allowDragging={true} expandOnClick={false} autoCollapse={false} lazyLoadFunction={lazyLoadFunction} isCollapsedChanging={(s, e) => {
            let node = e.node, tree = node.treeView;
            if (!node.isCollapsed && node.dataItem.reload) {
                // remove previous lazy-loaded items from data source
                node.dataItem.items = [];
                // re-bind the tree to remove the old nodes
                tree.loadTree();
            }
        }}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
