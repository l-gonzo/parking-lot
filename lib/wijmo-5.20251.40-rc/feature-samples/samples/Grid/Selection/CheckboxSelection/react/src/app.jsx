import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { Selector } from '@mescius/wijmo.grid.selector';
import { HeadersVisibility } from '@mescius/wijmo.grid';
import { CollectionView, PropertyGroupDescription } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const [state, setState] = useState({
        view: new CollectionView(data),
        grouped: true,
        headers: true,
        selectedItems: []
    });
    const selectorRef = useRef(null);
    const initGrid = useEvent((grid) => {
        setGroups(true);
        selectorRef.current = new Selector(grid, {
            itemChecked: (s, e) => {
                setState((prevState) => (Object.assign(Object.assign({}, prevState), { selectedItems: grid.rows.filter((r) => r.isSelected) })));
            }
        });
    });
    const setGroups = (groupsOn) => {
        let groups = state.view.groupDescriptions;
        groups.clear();
        if (groupsOn) {
            groups.push(new PropertyGroupDescription('country'), new PropertyGroupDescription('product'));
        }
        setState((prevState) => (Object.assign(Object.assign({}, prevState), { grouped: groupsOn })));
    };
    const setHeaders = (headersOn) => {
        var _a;
        const selector = selectorRef.current;
        if (selector) {
            let theGrid = (_a = selector.column) === null || _a === void 0 ? void 0 : _a.grid;
            if (theGrid) {
                theGrid.headersVisibility = headersOn
                    ? HeadersVisibility.All
                    : HeadersVisibility.Column;
                selector.column = headersOn
                    ? theGrid.rowHeaders.columns[0]
                    : theGrid.columns[0];
                setState((prevState) => (Object.assign(Object.assign({}, prevState), { headers: headersOn })));
            }
        }
    };
    return (<main className="container-fluid">
      <label>
        Grouped Data{' '}
        <input type="checkbox" checked={state.grouped} onChange={e => setGroups(e.target.checked)}/>
      </label>
      <label>
        Header Column{' '}
        <input type="checkbox" checked={state.headers} onChange={e => setHeaders(e.target.checked)}/>
      </label>
      <p>
        There are now <b>{state.selectedItems.length}</b> items selected.
      </p>
      <FlexGrid deferResizing={true} showMarquee={true} alternatingRowStep={0} itemsSource={state.view} initialized={initGrid}>
        <FlexGridColumn binding="id" header="ID" isReadOnly={true}/>
        <FlexGridColumn binding="country" header="Country"/>
        <FlexGridColumn binding="product" header="Product"/>
        <FlexGridColumn binding="discount" header="Discount" format="p0"/>
        <FlexGridColumn binding="downloads" header="Downloads"/>
        <FlexGridColumn binding="sales" header="Sales"/>
        <FlexGridColumn binding="expenses" header="Expenses"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
