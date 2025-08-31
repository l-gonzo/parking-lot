import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect } from 'react';
import * as wijmo from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
const view = new wijmo.CollectionView(data);
function App() {
    useEffect(() => {
        document.addEventListener('change', (e) => {
            // remove the old sort
            view.sortDescriptions.clear();
            //
            // add the new sorts
            e.target.value.split(',').forEach((prop) => {
                // Sort country in ascending order, other in descending order
                view.sortDescriptions.push(new wijmo.SortDescription(prop, prop === 'country'));
            });
        });
    }, []);
    return (<div className="container-fluid">
      <label>
        <input type="radio" name="sort" value="" defaultChecked={true}/>
        No Sort
      </label>
      <label>
        <input type="radio" name="sort" value="country"/>
        Sort by Country
      </label>
      <label>
        <input type="radio" name="sort" value="country,sales"/>
        Sort by Country and Sales
      </label>
      <label>
        <input type="radio" name="sort" value="country,sales,downloads"/>
        Sort by Country, Sales, and Downloads
      </label>
      <p>
        Result:
      </p>
      <wjGrid.FlexGrid itemsSource={view} showSort={true} allowSorting={false} alternatingRowStep={0} headersVisibility="Column"/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
