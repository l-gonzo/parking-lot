import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as wjInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [index, setIndex] = useState(null);
    const [item, setItem] = useState(null);
    const onInitialized = useEvent((sender) => {
        setIndex(sender.selectedIndex);
        setItem(sender.selectedItem);
    });
    const formatNumber = (value) => {
        return wijmo.Globalize.format(value, 'n0');
    };
    const onSelectedIndexChanged = useEvent((sender) => {
        setIndex(sender.selectedIndex);
        setItem(sender.selectedItem);
    });
    return (<main className="container-fluid">
      <div className="row">
        <div className="col-xs-4">
          <wjInput.ListBox displayMemberPath="country" itemsSource={data} selectedIndexChanged={onSelectedIndexChanged} initialized={onInitialized}>
          </wjInput.ListBox>
        </div>
        <div className="col-xs-8">
          {item
            ? (<p>
                  <b>Selection:</b><br />
                  Index: <b>{index}</b><br />
                  Country: <b>{item.country}</b><br />
                  GDP (US$M): <b>{formatNumber(item.gdpm)}</b><br />
                  Population: <b>{formatNumber(item.popk * 1000)}</b>
                </p>)
            : null}
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
