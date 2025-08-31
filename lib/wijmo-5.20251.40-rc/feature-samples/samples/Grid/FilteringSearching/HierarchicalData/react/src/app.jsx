import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const [filter, setFilter] = useState('');
    const flexRef = useRef(null);
    const applyHierarchicalFilter = () => {
        let grid = flexRef.current, rows = grid.rows;
        for (let i = 0; i < rows.length; i++) {
            let row = rows[i], // wijmo.grid.GroupRow
            state = row.dataItem, rng = row.getCellRange();
            // handle states (level 0)
            if (row.level == 0) {
                // check if the state name matches the filter
                let stateVisible = state.name.toLowerCase().indexOf(filter) >= 0;
                if (stateVisible) {
                    // it does, so show the state and all its cities
                    for (let j = rng.topRow; j <= rng.bottomRow; j++) {
                        rows[j].visible = true;
                    }
                }
                else {
                    // it does not, so check the cities
                    for (let j = rng.topRow + 1; j <= rng.bottomRow; j++) {
                        let city = rows[j].dataItem, cityVisible = city.name.toLowerCase().indexOf(filter) >=
                            0;
                        rows[j].visible = cityVisible;
                        stateVisible = stateVisible || cityVisible;
                    }
                    // if at least one city is visible, the state is visible
                    rows[i].visible = stateVisible;
                }
                // move on to the next group
                i = rng.bottomRow;
            }
        }
    };
    useEffect(() => {
        if (flexRef.current) {
            applyHierarchicalFilter();
        }
    }, [filter]);
    return (<main className="container-fluid">
      <div className="container-fluid">
        <div className="input-group">
          <div className="input-group-addon">
            <span className="glyphicon glyphicon-search"></span>
          </div>
          <input className="form-control" placeholder="Filter" value={filter} onInput={(s) => setFilter(s.target.value.toLowerCase())}/>
        </div>
        <FlexGrid childItemsPath="cities" headersVisibility="Column" itemsSource={data} initialized={(s) => flexRef.current = s} sortedColumn={applyHierarchicalFilter}/>
        <p>
          For more details in hierarchical filtering, please see our{' '}
          <a href="https://www.grapecity.com/blogs/filter-hierarchical-data-flexgrid/" target="_blank">
            How to Filter Hierarchical Data in FlexGrid and Angular
          </a>
          {' '}blog.
        </p>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
