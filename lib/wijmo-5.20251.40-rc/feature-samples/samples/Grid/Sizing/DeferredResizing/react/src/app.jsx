import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const [deferResizing, setDeferResizing] = useState(true);
    const ckChanged = (e) => {
        setDeferResizing(e.target.checked);
    };
    return (<main className="container-fluid">
      <label htmlFor="deferResizing">Defer Resizing
        <input id="deferResizing" type="checkbox" checked={deferResizing} onChange={ckChanged}/>
      </label>
      <wjcGrid.FlexGrid itemsSource={data} deferResizing={deferResizing}></wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
