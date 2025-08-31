import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import useEvent from 'react-use-event-hook';
import React, { useRef, useState } from 'react';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { GroupPanel } from '@mescius/wijmo.react.grid.grouppanel';
import { Menu, MenuItem, MenuSeparator } from '@mescius/wijmo.react.input';
import { CollectionView, SortDescription } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
const view = new CollectionView(data, {
    groupDescriptions: ['country', 'product']
});
function App() {
    const [grid, setGrid] = useState(null);
    const [groupIndex, setGroupIndex] = useState(null);
    const contextMenuRef = useRef(null);
    const handleItemClicked = useEvent((s) => {
        let cv = grid.collectionView;
        switch (s.selectedIndex) {
            case 0: // expand all
                grid.collapseGroupsToLevel(groupIndex + 1);
                break;
            case 1: // collapse all
                grid.collapseGroupsToLevel(groupIndex);
                break;
            case 3: // sort asc
            case 4: // sort desc
            case 5: // no sort
                cv.deferUpdate(() => {
                    cv.sortDescriptions.clear();
                    if (s.selectedIndex != 5) {
                        let binding = cv.groupDescriptions[groupIndex].propertyName;
                        cv.sortDescriptions.push(new SortDescription(binding, s.selectedIndex == 3));
                    }
                });
                break;
            case 7: // remove group
                cv.groupDescriptions.removeAt(groupIndex);
                break;
        }
    });
    return (<div className="container-fluid">
      <GroupPanel initialized={(s) => {
            s.hostElement.addEventListener('contextmenu', (e) => {
                var _a;
                let groupDescription = s.hitTest(e), cv = s.collectionView;
                if (groupDescription) {
                    setGroupIndex(cv.groupDescriptions.indexOf(groupDescription));
                    (_a = contextMenuRef.current) === null || _a === void 0 ? void 0 : _a.show(e);
                }
                e.preventDefault();
            });
        }} className="group-panel" grid={grid} placeholder="Drag columns here to create groups"/>
      <FlexGrid initialized={(s) => setGrid(s)} itemsSource={view}/>
      <Menu style={{ display: 'none' }} dropDownCssClass='ctx-menu' initialized={(s) => contextMenuRef.current = s} itemClicked={handleItemClicked}>
        <MenuItem>
          <span className='wj-glyph-down-right'></span> Expand All
        </MenuItem>
        <MenuItem>
          <span className='wj-glyph-right'></span> Collapse All
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <span className='wj-glyph-up'></span> Sort Ascending
        </MenuItem>
        <MenuItem>
          <span className='wj-glyph-down'></span> Sort Descending
        </MenuItem>
        <MenuItem>
          <span className='wj-glyph-circle'></span> Remove Sort
        </MenuItem>
        <MenuSeparator />
        <MenuItem>
          <span>&times;</span> Remove Group
        </MenuItem>
      </Menu>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
