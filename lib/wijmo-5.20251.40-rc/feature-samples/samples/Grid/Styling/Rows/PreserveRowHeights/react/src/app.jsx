import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const gridRef = useRef(null);
    const initialGrid = useEvent((grid) => {
        gridRef.current = grid;
        const heightMap = new Map();
        gridRef.current.loadingRows.addHandler(() => {
            gridRef.current.rows.forEach((row) => {
                heightMap.set(row.dataItem, row.height);
            });
            console.log('saved');
        });
        gridRef.current.loadedRows.addHandler(() => {
            gridRef.current.rows.forEach((row) => {
                let height = heightMap.get(row.dataItem);
                if (height != null) {
                    row.height = height;
                }
            });
            console.log('restored');
        });
    });
    const onReload = () => {
        gridRef.current.collectionView.refresh();
    };
    return (<main className="container-fluid">
      <button className="btn btn-default" onClick={onReload}>
        Reload
      </button>
      <wjcGrid.FlexGrid itemsSource={data} allowResizing="Both" initialized={initialGrid}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
