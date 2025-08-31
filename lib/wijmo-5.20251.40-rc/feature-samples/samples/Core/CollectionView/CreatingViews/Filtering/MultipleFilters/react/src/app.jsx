import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import { CollectionView, Globalize } from '@mescius/wijmo';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { FlexGridFilter } from '@mescius/wijmo.react.grid.filter';
import './app.css';
import { data } from './data';
function App() {
    const [itemCount, setItemCount] = useState();
    const filterTextRef = useRef('');
    const viewRef = useRef(null);
    const setCountryFilter = (text) => {
        var _a;
        filterTextRef.current = text;
        (_a = viewRef.current) === null || _a === void 0 ? void 0 : _a.refresh();
    };
    useEffect(() => {
        const view = new CollectionView(data, {
            collectionChanged: (s) => {
                setItemCount(s.totalItemCount);
            }
        });
        view.filters.push(item => {
            let text = filterTextRef.current;
            return !text || item.country.toLowerCase().indexOf(text) > -1;
        });
        setItemCount(view.totalItemCount);
        viewRef.current = view;
    }, []);
    return (<div className="container-fluid">
      <input className="form-control" placeholder="country filter" onInput={e => setCountryFilter(e.target.value)}/>
      <p>
        Result ({Globalize.format(itemCount, 'n0')} items):
      </p>
      <FlexGrid alternatingRowStep={0} headersVisibility="Column" itemsSource={viewRef.current}>
        <FlexGridFilter />
      </FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
