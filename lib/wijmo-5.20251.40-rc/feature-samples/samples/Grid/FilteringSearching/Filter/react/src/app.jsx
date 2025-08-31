import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const flexRef = useRef(null);
    const initialized = useEvent((flex) => {
        flexRef.current = flex;
    });
    const handleFilterInput = (event) => {
        let filter = event.currentTarget.value.toLowerCase();
        flexRef.current.collectionView.filter = (item) => {
            return (filter.length == 0 ||
                item.country.toLowerCase().indexOf(filter) > -1);
        };
    };
    return (<main className="container-fluid">
      <div className="input-group">
        <div className="input-group-addon">
          <span className="glyphicon glyphicon-search"></span>
        </div>
        <input onInput={handleFilterInput} className="form-control" placeholder="Country Filter"/>
      </div>
      <wjGrid.FlexGrid initialized={initialized} itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
