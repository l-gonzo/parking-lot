import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid.multirow';
import './app.css';
import { data } from './data';
function App() {
    const [textContent, setTextContent] = useState('Freeze');
    const [freezeMultirow, setFreezeMultirow] = useState({});
    const initSlip = useEvent((freezeMultirow) => {
        setFreezeMultirow(freezeMultirow);
    });
    const onFreezeClick = () => {
        freezeMultirow.frozenColumns = freezeMultirow.frozenColumns ? 0 : 2;
        freezeMultirow.frozenRows = freezeMultirow.frozenRows ? 0 : 2;
        setFreezeMultirow(freezeMultirow);
        setTextContent(freezeMultirow.frozenRows == 0 ? 'Freeze' : 'Unfreeze');
    };
    return (<div className="container-fluid">
      <wjGrid.MultiRow itemsSource={data.orders} layoutDefinition={data.ldTwoLines} initialized={initSlip}/>
      <br />
      <button className="btn btn-default" onClick={onFreezeClick} dangerouslySetInnerHTML={{ __html: textContent }}>
      </button>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
