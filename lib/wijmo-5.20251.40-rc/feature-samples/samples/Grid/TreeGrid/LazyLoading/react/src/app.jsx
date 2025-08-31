import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { createNode, data } from './data';
function App() {
    const gridRef = useRef(null);
    const initialGrid = useEvent((grid) => {
        gridRef.current = grid;
        gridRef.current.collapseGroupsToLevel(0);
        updateRowCount(gridRef.current);
    });
    const onGroupCollapsedChanged = useEvent((s, e) => {
        let row = s.rows[e.row], item = row.dataItem;
        // did we just expand a node with a dummy child?
        if (!row.isCollapsed && item.children.length == 1 && item.children[0].name == '') {
            // can't lazy load while updating rows
            if (s.rows.isUpdating) {
                row.isCollapsed = true;
                return;
            }
            // replace the dummy child with actual nodes
            item.children.length = 0;
            let cnt = Math.round(Math.random() * 5) + 1;
            for (let i = 0; i < cnt; i++) {
                let node = createNode();
                item.children.push(node);
            }
            // refresh the view
            s.collectionView.refresh();
            // collapse the new item's child items
            for (let i = row.index + 1; i < s.rows.length; i++) {
                let childRow = s.rows[i];
                if (childRow.level <= row.level) {
                    break;
                }
                childRow.isCollapsed = true;
            }
            // update row count
            updateRowCount(s);
        }
    });
    const updateRowCount = (grid) => {
        const text = wjcCore.Globalize.format(grid.rows.length, 'n0');
        const node = document.querySelectorAll('#rowCount')[0];
        node.innerHTML = text;
    };
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid itemsSource={data} headersVisibility="Column" groupCollapsedChanged={onGroupCollapsedChanged} initialized={initialGrid} childItemsPath="children">
        <wjcGrid.FlexGridColumn binding="name" header="Customer Name" width="*"/>
        <wjcGrid.FlexGridColumn binding="id" header="ID" align="center" css-class="id-column"/>
      </wjcGrid.FlexGrid>
      <p>
        The grid currently has <b id="rowCount"></b> rows.
      </p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
