import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const gridRef = useRef(null);
    const dragIndexRef = useRef(0);
    const handleInitialized = useEvent((grid) => {
        gridRef.current = grid;
    });
    const handleDraggingRow = useEvent((s, e) => {
        dragIndexRef.current = e.row;
        s.collectionView.moveCurrentToPosition(dragIndexRef.current);
    });
    const handleDraggedRow = useEvent((s, e) => {
        let dropIndex = e.row, arr = s.collectionView.sourceCollection;
        s.collectionView.deferUpdate(() => {
            let item = arr[dragIndexRef.current];
            arr.splice(dragIndexRef.current, 1);
            arr.splice(dropIndex, 0, item);
            s.collectionView.moveCurrentToPosition(dropIndex);
        });
    });
    const showCurrentItem = () => {
        var _a;
        const currItem = JSON.stringify((_a = gridRef.current) === null || _a === void 0 ? void 0 : _a.collectionView.currentItem);
        alert('The currentItem is: ' + currItem);
    };
    return (<main className="container-fluid">
      <FlexGrid itemsSource={data} selectionMode="ListBox" alternatingRowStep={0} allowSorting={false} allowDragging="Both" initialized={handleInitialized} draggingRow={handleDraggingRow} draggedRow={handleDraggedRow}/>
      <button className="btn btn-default" onClick={showCurrentItem}>
        Show current item
      </button>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
