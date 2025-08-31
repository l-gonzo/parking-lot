import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import * as wjCore from '@mescius/wijmo';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
const originalView = new wjCore.CollectionView(data);
function App() {
    const [view, setView] = useState(new wjCore.CollectionView(originalView.items));
    useEffect(() => {
        document.addEventListener('change', (e) => {
            let filterType = e.target.value;
            const newView = new wjCore.CollectionView(originalView.items);
            newView.filter = (item) => {
                switch (filterType) {
                    case 'country':
                        return item.country == 'US';
                    case 'sales':
                        return item.sales > 9000;
                    case 'downloads':
                        return item.downloads > 19000;
                    default:
                        return true;
                }
            };
            setView(newView);
        });
    }, []);
    return (<div className="container-fluid">
      <label>
        <input type="radio" name="filter" value="" defaultChecked={true}/>
        No Filter
      </label>
      <label>
        <input type="radio" name="filter" value="country"/>
        US only
      </label>
      <label>
        <input type="radio" name="filter" value="sales"/>
        Sales {'>'} 9,000
      </label>
      <label>
        <input type="radio" name="filter" value="downloads"/>
        Downloads {'>'} 19,000
      </label>
      <p>
        Result ({view.items.length} items):
      </p>
      <wjGrid.FlexGrid alternatingRowStep={0} headersVisibility="Column" itemsSource={view}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
