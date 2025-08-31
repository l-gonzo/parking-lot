import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcSheet from '@mescius/wijmo.grid.sheet';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjGridSheet from '@mescius/wijmo.react.grid.sheet';
import './app.css';
import { data, countries, products } from './data';
function App() {
    const [sortManager, setSortManager] = useState(null);
    const [columns, setColumns] = useState([]);
    const [time, setTime] = useState(0);
    const initializeFlexSheet = useEvent((flex) => {
        flex.deferUpdate(() => {
            let column = flex.columns.getColumn("countryId");
            if (column && !column.dataMap) {
                column.dataMap = buildDataMap(countries);
            }
            column = flex.columns.getColumn("productId");
            if (column && !column.dataMap) {
                column.width = 100;
                column.dataMap = buildDataMap(products);
            }
            column = flex.columns.getColumn("amount");
            if (column) {
                column.format = "c2";
            }
            setSortManager(flex.sortManager);
            setColumns(getColumns(flex));
        });
        flex.selectedSheetChanged.addHandler(() => {
            setColumns(getColumns(flex));
            if (!sortManager) {
                setSortManager(flex.sortManager);
            }
        });
        flex.columnChanged.addHandler(() => {
            setColumns(getColumns(flex));
        });
        flex.sortManager.sortDescriptions.collectionChanged.addHandler(() => {
            forceUpdate();
        });
    });
    // commit the sorts
    const commitSort = () => {
        sortManager.commitSort();
        forceUpdate();
    };
    // cancel the sorts
    const cancelSort = () => {
        sortManager.cancelSort();
        forceUpdate();
    };
    // add new sort level
    const addSortLevel = () => {
        sortManager.addSortLevel();
        forceUpdate();
    };
    // delete current sort level
    const deleteSortLevel = () => {
        sortManager.deleteSortLevel();
        forceUpdate();
    };
    // copy a new sort level by current sort level setting.
    const copySortLevel = () => {
        sortManager.copySortLevel();
        forceUpdate();
    };
    // move the sort level
    const moveSortLevel = (offset) => {
        sortManager.moveSortLevel(offset);
        forceUpdate();
    };
    // apply column index property for sort item
    const applySortColumnIndex = (e, sortItem) => {
        sortItem.columnIndex = e.target.value;
    };
    // apply asceding property for sort item
    const applySortAscending = (e, sortItem) => {
        if (e.target.value === "true") {
            sortItem.ascending = true;
        }
        else {
            sortItem.ascending = false;
        }
    };
    // build a data map from a string array using the indices as keys
    const buildDataMap = (items) => {
        let map = [];
        for (let i = 0; i < items.length; i++) {
            map.push({ key: i, value: items[i] });
        }
        return new wjcGrid.DataMap(map, "key", "value");
    };
    const getColumns = (flexSheet) => {
        let columns = [], i = 0;
        if (flexSheet) {
            for (; i < flexSheet.columns.length; i++) {
                columns.push("Column " + wjcSheet.FlexSheet.convertNumberToAlpha(i));
            }
        }
        return columns;
    };
    const renderOption = (sortItem, column, i) => {
        return (<option key={i} selected={(i === sortItem.columnIndex)} value={i}>{column}</option>);
    };
    const getClass = (sortItem) => {
        let flag = (sortItem === sortManager.sortDescriptions.currentItem);
        if (flag) {
            return "success";
        }
        return "";
    };
    const onTrClick = (sortItem) => {
        sortManager.sortDescriptions.moveCurrentTo(sortItem);
        forceUpdate();
    };
    const renderTr = (sortItem, i) => {
        const option = columns.map((column, i) => renderOption(sortItem, column, i));
        return (<tr key={i} onClick={() => onTrClick(sortItem)} className={getClass(sortItem)}>
        <td>
          <select className="form-control" onChange={(e) => applySortColumnIndex(e, sortItem)}>
            <option value="-1"></option>
            {option}
          </select>
        </td>
        <td>
          <select className="form-control" onChange={(e) => applySortAscending(e, sortItem)}>
            <option value="true" selected={sortItem.ascending}>Ascending</option>
            <option value="false" selected={!sortItem.ascending}>Descending</option>
          </select>
        </td>
      </tr>);
    };
    const renderTbody = () => {
        if (!sortManager) {
            return;
        }
        const rows = sortManager.sortDescriptions.items.map((sortItem, i) => renderTr(sortItem, i));
        return (<tbody>
        {rows}
      </tbody>);
    };
    const forceUpdate = () => {
        setTime(new Date().getTime());
    };
    return (<div className="container-fluid">
      <wjGridSheet.FlexSheet initialized={initializeFlexSheet}>
        <wjGridSheet.Sheet name="Country" itemsSource={data}/>
      </wjGridSheet.FlexSheet>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th className="text-center" style={{ width: "50%" }}>Column</th>
            <th className="text-center" style={{ width: "50%" }}>Order</th>
          </tr>
        </thead>
        {renderTbody()}
      </table>
      <div className="btn-group">
        <button type="button" className="btn btn-default" onClick={addSortLevel}>Add Level</button>
        <button type="button" className="btn btn-default" onClick={deleteSortLevel}>Delete Level</button>
        <button type="button" className="btn btn-default" onClick={copySortLevel}>Copy Level</button>
      </div>
      <div className="btn-group">
        <button id="moveup" type="button" className="btn btn-default" disabled={sortManager && sortManager.sortDescriptions.currentPosition <= 0} onClick={() => moveSortLevel(-1)}>
          <span className="glyphicon glyphicon-arrow-up"></span>
        </button>
        <button id="movedown" type="button" className="btn btn-default" disabled={sortManager && sortManager.sortDescriptions.currentPosition >= sortManager.sortDescriptions.itemCount - 1} onClick={() => moveSortLevel(1)}>
          <span className="glyphicon glyphicon-arrow-down"></span>
        </button>
      </div>
      <div className="btn-group">
        <button type="button" className="btn btn-default" onClick={commitSort}>OK</button>
        <button type="button" className="btn btn-default" onClick={cancelSort}>Cancel</button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
