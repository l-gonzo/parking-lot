import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjCore from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjGridFilter from '@mescius/wijmo.react.grid.filter';
import './app.css';
import { data } from './data';
const view = new wjCore.CollectionView(data);
const view2 = new wjCore.CollectionView();
function App() {
    const [filter, setFilter] = useState('');
    const [counter, setCounter] = useState(view.items.length);
    const updateFilter = useEvent((e) => {
        setFilter(e.target.value);
    });
    const collectionChanged = useEvent((sender) => {
        setCounter(sender.items.length);
    });
    const filterView = useEvent((filter = '') => {
        let filterText = filter.toLowerCase();
        view.filter = (item) => {
            return filterText
                ? item.country.toLowerCase().indexOf(filterText) > -1
                : true;
        };
        view2.sourceCollection = view.items;
        setCounter(view2.items.length);
    });
    useEffect(() => {
        filterView(filter);
    }, [filter]);
    useEffect(() => {
        view2.sourceCollection = view.items;
        view2.collectionChanged.addHandler(collectionChanged);
    }, []);
    return (<div className="container-fluid">
      <div className="form-group row">
        <div className="col-md-2">
          <input className="form-control" placeholder="country filter" value={filter} onChange={updateFilter}/>
        </div>
      </div>
      <p>
        Result ({counter} items):
      </p>
      <wjGrid.FlexGrid alternatingRowStep={0} headersVisibility="Column" itemsSource={view2}>
        <wjGridFilter.FlexGridFilter />
      </wjGrid.FlexGrid>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
