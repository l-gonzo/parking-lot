import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import './app.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { ListBox } from '@mescius/wijmo.react.input';
import { CollectionView, toHeaderCase, ObservableArray } from '@mescius/wijmo';
import { gridData } from './data';
function App() {
    // data fields
    const fieldsAvailable = useRef(Object.keys(gridData[0]));
    const [data] = useState(new CollectionView(gridData));
    // listbox collection
    const [columnsAvailable] = useState(new CollectionView(fieldsAvailable.current));
    const [columns] = useState(new CollectionView([]));
    const [gridCols, setGridCols] = useState([]);
    const [listIndex, setListIndex] = useState(0);
    // Initialize the first 3 columns by default
    React.useEffect(() => {
        for (let i = 0; i < 3; i++) {
            columnsAvailable.moveCurrentToFirst();
            addColumn(columnsAvailable.currentItem);
        }
    }, []); // Runs once after the initial render
    const addColumn = (item) => {
        var item = columnsAvailable.currentItem, index = columns.currentPosition;
        if (item) {
            columnsAvailable.remove(item);
            columns.sourceCollection.splice(Math.max(0, index), 0, item);
            columns.moveCurrentTo(item);
            columns.refresh();
            //re-render component
            setGridCols(columns.sourceCollection.slice());
        }
    };
    const removeColumn = () => {
        var item = columns.currentItem, index = columnsAvailable.currentPosition;
        if (item) {
            columns.remove(item);
            columnsAvailable.sourceCollection.splice(Math.max(0, index), 0, item);
            columnsAvailable.moveCurrentTo(item);
            columnsAvailable.refresh();
            //re-render component
            setGridCols(columns.sourceCollection.slice());
        }
    };
    const moveColumn = (offset) => {
        var item = columns.currentItem;
        if (item) {
            var arr = columns.sourceCollection, index = arr.indexOf(item), newIndex = index + offset;
            if (index > -1 && newIndex > -1) {
                arr.splice(index, 1);
                arr.splice(newIndex, 0, item);
                columns.moveCurrentTo(item);
                columns.refresh();
            }
            //re-render component
            setGridCols(columns.sourceCollection.slice());
        }
    };
    const onDraggedColumn = (s) => {
        var _columns = new ObservableArray();
        for (var i = 0; i < s.columns.length; i++) {
            _columns.push(s.columns[i].binding);
        }
        columns.sourceCollection = _columns;
        setGridCols(_columns);
    };
    const columnHeaderCase = (col) => {
        return toHeaderCase(col);
    };
    const indexChanged = (s) => {
        // on index change,re-render component
        setListIndex(s.selectedIndex);
    };
    return (<main className="container-fluid">
      <div className="row">
        <div className="col-sm-4 col-md-4">
          <h3>Edit the ColumnCollection</h3>
          <div className="row">
            <div className="col-md-5">
              <ListBox itemsSource={columnsAvailable} className="wide"/>
            </div>
            <div className="col-md-2">
              <button type="button" aria-label="right button" className="btn btn-default btn-lg btn-block" disabled={columnsAvailable.itemCount == 0} onClick={() => addColumn(columnsAvailable.currentItem)}>
                <span className="wj-glyph-right"></span>
              </button>
              <button type="button" aria-label="left button" className="btn btn-default btn-lg btn-block" disabled={columns.itemCount == 0} onClick={removeColumn}>
                <span className="wj-glyph-left"></span>
              </button>
              <button type="button" aria-label="up button" className="btn btn-default btn-lg btn-block" disabled={columns.currentPosition <= 0} onClick={() => moveColumn(-1)}>
                <span className="wj-glyph-up"></span>
              </button>
              <button type="button" aria-label="down button" className="btn btn-default btn-lg btn-block" disabled={columns.currentPosition == columns.itemCount - 1} onClick={() => moveColumn(1)}>
                <span className="wj-glyph-down"></span>
              </button>
            </div>
            <div className="col-md-5">
              <ListBox itemsSource={columns} selectedIndexChanged={indexChanged} className="wide"/>
            </div>
          </div>
        </div>
        <div className="col-sm-8 col-md-8">
          <h3>See the result here</h3>
          <ul>
            {gridCols.map((col, index) => (<li key={index}>{columnHeaderCase(col)}</li>))}
          </ul>
          <FlexGrid itemsSource={data} className="wide" autoGenerateColumns={false} draggedColumn={onDraggedColumn}>
            {gridCols.map((col) => (<FlexGridColumn key={col} binding={col} header={columnHeaderCase(col)}/>))}
          </FlexGrid>
        </div>
      </div>
    </main>);
}
export default App;
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
