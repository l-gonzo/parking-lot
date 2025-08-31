import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useState } from 'react';
import * as wijmo from '@mescius/wijmo';
import { data } from './data';
const view = new wijmo.CollectionView(data);
function App() {
    const [array, setArray] = useState(data);
    const sort = (ascending) => {
        // sort CollectionView
        view.sortDescriptions.clear();
        view.sortDescriptions.push(new wijmo.SortDescription('', ascending));
        // sort JavaScript array
        if (ascending) {
            setArray([...array.sort()]);
        }
        else {
            setArray([...array.reverse()]);
        }
    };
    useEffect(() => {
        sort(true);
    }, []);
    return (<div className="container-fluid">
      <button className="btn" onClick={e => sort(true)}>Sort Ascending</button>
      <button className="btn" onClick={e => sort(false)}>Sort Descending</button>

      <div className="row">
        <div className="col-xs-6">
          <h4>
            JavaScript array.sort:
          </h4>
          <ol>
            {array.map((item) => {
            return <li key={item}>
                  {item}
                </li>;
        })}
          </ol>
        </div>
        <div className="col-xs-6">
          <h4>
            CollectionView.sort:
          </h4>
          <ol>
            {view.items.map((item) => {
            return <li key={item}>
                  {item}
                </li>;
        })}
          </ol>
        </div>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
