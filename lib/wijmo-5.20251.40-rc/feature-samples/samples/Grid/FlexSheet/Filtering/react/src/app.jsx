import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjGridSheet from '@mescius/wijmo.react.grid.sheet';
import './app.css';
import { data, countries, products } from './data';
function App() {
    const flexRef = useRef(null);
    const initializeFlexSheet = useEvent((flex) => {
        flexRef.current = flex;
        flex.deferUpdate(() => {
            let column = flex.columns.getColumn("countryId");
            if (column && !column.dataMap) {
                column.dataMap = buildDataMap(countries);
            }
            column = flex.columns.getColumn("productId");
            if (column && !column.dataMap) {
                column.dataMap = buildDataMap(products);
            }
            column = flex.columns.getColumn("amount");
            if (column) {
                column.format = "c2";
            }
        });
    });
    const handleShowFilterClick = () => {
        flexRef.current.showColumnFilter();
    };
    const buildDataMap = (items) => {
        let map = [];
        for (let i = 0; i < items.length; i++) {
            map.push({ key: i, value: items[i] });
        }
        return new wjcGrid.DataMap(map, "key", "value");
    };
    return (<div className="container-fluid">
      <wjGridSheet.FlexSheet initialized={initializeFlexSheet}>
        <wjGridSheet.Sheet name="Country" itemsSource={data}/>
      </wjGridSheet.FlexSheet>
      <button onClick={handleShowFilterClick} type="button" className="btn btn-default">Show Filter</button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
