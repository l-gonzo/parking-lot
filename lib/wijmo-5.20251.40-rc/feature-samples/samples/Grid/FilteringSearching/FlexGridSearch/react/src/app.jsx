import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { FlexGridFilter } from '@mescius/wijmo.react.grid.filter';
import { FlexGridSearch } from '@mescius/wijmo.react.grid.search';
import { CollectionView } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const theGridRef = useRef(null);
    const theSearchRef = useRef(null);
    const [itemCount, setItemCount] = useState(200);
    const viewRef = useRef(new CollectionView(data));
    useEffect(() => {
        viewRef.current.collectionChanged.addHandler((s) => setItemCount(s.itemCount));
        if (theGridRef.current && theSearchRef.current) {
            theSearchRef.current.control.grid = theGridRef.current.control;
        }
    }, [theGridRef.current, theSearchRef.current, viewRef.current]);
    return (<main className="container-fluid">
      <FlexGridSearch ref={theSearchRef} placeholder='FlexGridSearch'/>
      <FlexGrid ref={theGridRef} itemsSource={viewRef.current}>
        <FlexGridFilter />
      </FlexGrid>
      <p>The total item count is now <b>{itemCount}</b>.</p>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
