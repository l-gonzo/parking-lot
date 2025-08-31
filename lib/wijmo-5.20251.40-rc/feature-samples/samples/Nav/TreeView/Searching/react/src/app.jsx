import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const wjTreeViewControlRef = useRef(null);
    const initTreeView = useEvent((ctl) => {
        wjTreeViewControlRef.current = ctl;
    });
    const onSelectedIndexChanged = useEvent((s) => {
        if (s.selectedItem) {
            wjTreeViewControlRef.current.selectedItem = s.selectedItem.item;
        }
    });
    const getSearchList = (items, searchList, path) => {
        // set defaults
        if (searchList == null)
            searchList = [];
        if (path == null)
            path = '';
        // add items and sub-items
        for (var i = 0; i < items.length; i++) {
            var item = items[i];
            searchList.push({
                item: item,
                path: path + item.header,
                keywords: item.keywords
            });
            if (item.items) {
                getSearchList(item.items, searchList, path + item.header + ' / ');
            }
        }
        return searchList;
    };
    return (<div className="container-fluid">
      <label htmlFor="search">Search: </label>
      <wjInput.AutoComplete itemsSource={getSearchList(data, null, null)} selectedIndex={-1} displayMemberPath="path" searchMemberPath="keywords" selectedIndexChanged={onSelectedIndexChanged}/>
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="items" initialized={initTreeView}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
