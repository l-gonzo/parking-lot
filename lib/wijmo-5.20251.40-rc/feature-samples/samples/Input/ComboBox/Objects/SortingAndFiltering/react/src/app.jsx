import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [count, setCount] = useState(0);
    const viewRef = useRef(new wijmo.CollectionView(data, {
        currentChanged: () => forceUpdate(),
        // 20 million people or more
        filter: (item) => item.popk > 20000,
        // sort and filter the collectionView
        sortDescriptions: [
            new wijmo.SortDescription('country', true)
        ]
    }));
    const forceUpdate = useEvent(() => setCount(count + 1));
    const formatCurrency = (number) => {
        return wijmo.Globalize.format(number, 'c0');
    };
    const formatNumber = (number) => {
        return wijmo.Globalize.format(number, 'n');
    };
    return (<main className="container-fluid">
      <div className="form-group">
        <label htmlFor="theCombo">Select an item:</label>
        <wjInput.ComboBox id="theCombo" displayMemberPath="country" itemsSource={viewRef.current}/>
      </div>
      {viewRef.current.currentItem ? (<div>
          <div>Country: <b>{viewRef.current.currentItem.country}</b></div>
          <div>GDP (M$/yr): <b>{formatCurrency(viewRef.current.currentItem.gdpm)}</b></div>
          <div>Population (thousands): <b>{formatNumber(viewRef.current.currentItem.popk)}</b></div>
          <div>GRP/Capita: <b>{formatCurrency(viewRef.current.currentItem.gdpcap)}</b></div>
          <div>Rank: <b>{viewRef.current.currentItem.id}</b></div>
        </div>) : null}
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
