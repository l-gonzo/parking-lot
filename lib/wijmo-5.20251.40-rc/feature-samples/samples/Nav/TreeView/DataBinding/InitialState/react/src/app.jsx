import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import * as wjNav from '@mescius/wijmo.react.nav';
import './app.css';
import { data } from './data';
function App() {
    const theTreeSelectedLoadedItems = (s) => {
        s.selectedItem = findItem(s.itemsSource, "Solar Panel");
    };
    const onTreeCollapsedLoadedItems = (s) => {
        s.collapseToLevel(0);
    };
    const onTreeExpandedLoadedItems = (s) => {
        s.collapseToLevel(10);
    };
    const findItem = (items, str) => {
        for (var i = 0; items && i < items.length; i++) {
            if (items[i].header.indexOf(str) !== -1) {
                return items[i];
            }
            const result = findItem(items[i].items, str);
            if (result) {
                return result;
            }
        }
        return null;
    };
    return (<div className="container-fluid">
      <wjNav.TreeView itemsSource={data}/>
      <h2>Selecting a default item</h2>
      <p>
        If you select an item when the tree loads, it will
        automatically ensure the selected node is visible,
        expanding the tree and scrolling as needed.
        In this case, we selected the 'Solar Panel' item:
      </p>
      <wjNav.TreeView itemsSource={data} loadedItems={theTreeSelectedLoadedItems}/>
      <h2>Collapsing to a given Level</h2>
      <p>
        Use the
        <b>collapseToLevel</b> method to collapse or expand
        the tree to a given level when it loads. For example, the
        trees below start totally collapsed and totally expanded:
      </p>
      <wjNav.TreeView itemsSource={data} loadedItems={onTreeCollapsedLoadedItems}/>
      <wjNav.TreeView itemsSource={data} loadedItems={onTreeExpandedLoadedItems}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
