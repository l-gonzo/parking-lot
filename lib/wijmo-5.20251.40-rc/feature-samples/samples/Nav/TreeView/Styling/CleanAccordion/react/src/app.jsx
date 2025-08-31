import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjNav from '@mescius/wijmo.react.nav';
import * as wjCore from '@mescius/wijmo';
import './app.css';
import { getData } from './data';
const getTreeData = (data) => {
    var treeData = [];
    for (var i = 0; i < data.length; i++) {
        treeData.push({
            header: data[i].name,
            detail: [data[i]]
        });
    }
    return treeData;
};
const data = getTreeData(getData());
function App() {
    const wjTreeViewControl = useRef(null);
    const itemTemplate = useRef('<div class="item">' +
        '<b>{city}</b> ({state})<br/>' +
        '{address}<br/>' +
        'Phone: <b>{phone}</b><br/>' +
        'Fax: <b>{fax}</b><br/>' +
        'Website: <a href="{site}">{site}</a><br/>' +
        '</div>');
    const initTreeView = useEvent((ctl) => {
        wjTreeViewControl.current = ctl;
        wjTreeViewControl.current.selectedItem = wjTreeViewControl.current.itemsSource[0];
        const elem = document.getElementById('selected');
        if (elem) {
            elem.textContent = wjTreeViewControl.current.selectedNode.dataItem.header;
        }
        wjTreeViewControl.current.hostElement.addEventListener("keydown", function (e) {
            var node = null;
            switch (e.keyCode) {
                case wjCore.Key.Up:
                    node = wjTreeViewControl.current.selectedNode.previousSibling();
                    break;
                case wjCore.Key.Down:
                    node = wjTreeViewControl.current.selectedNode.nextSibling();
                    break;
            }
            if (node) {
                wjTreeViewControl.current.selectedNode = node;
                if (elem) {
                    elem.textContent = node.dataItem.header;
                }
                e.preventDefault();
            }
        });
    });
    const onFormatItem = useEvent((s, e) => {
        switch (e.level) {
            //
            // level 0: wrap header in an H1 tag
            case 0:
                e.element.innerHTML = '<h1>' + e.dataItem.header + '<h1>';
                break;
            //
            // level 1: use template to create details
            case 1:
                var html = wjCore.format(itemTemplate.current, e.dataItem, function (data, name, fmt, val) {
                    if (wjCore.isString(data[name])) {
                        val = wjCore.escapeHtml(data[name]);
                    }
                    return val;
                });
                e.element.innerHTML = html;
                break;
        }
    });
    const onSelectedItemChanged = () => {
        var node = wjTreeViewControl.current.selectedNode;
        if (node && node.parentNode) {
            node = wjTreeViewControl.current.selectedNode = node.parentNode;
        }
        node.isCollapsed = false;
        const elem = document.getElementById('selected');
        if (elem) {
            elem.textContent = node.dataItem.header;
        }
    };
    return (<div className="container-fluid">
      <p>
        Selected item: <b><span id="selected"></span></b>
      </p>
      <wjNav.TreeView itemsSource={data} displayMemberPath="header" childItemsPath="detail" formatItem={onFormatItem} selectedItemChanged={onSelectedItemChanged} initialized={initTreeView}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
