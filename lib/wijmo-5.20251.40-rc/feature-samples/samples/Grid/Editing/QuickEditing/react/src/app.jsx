import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const [quickEdit, setQuickEdit] = useState(true);
    const onQuickEditChange = () => {
        setQuickEdit(!quickEdit);
    };
    const handleBeginningEdit = useEvent((s, e) => {
        if (e.data.type == 'keypress' && !quickEdit) {
            e.cancel = true;
        }
    });
    const initializeGrid = useEvent((flex) => {
        flex.beginningEdit.addHandler(handleBeginningEdit);
    });
    return (<main className="container-fluid">
      <label>
        Allow Quick-Editing
        <input onChange={onQuickEditChange} className="check-box" type="checkbox" checked={quickEdit}/>
      </label>
      <wjGrid.FlexGrid initialized={initializeGrid} itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
