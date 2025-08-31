import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import '@mescius/wijmo.touch'; // support drag/drop on touch devices
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { GroupPanel } from '@mescius/wijmo.react.grid.grouppanel';
import './app.css';
import { data } from './data';
function App() {
    const [refresh, setRefresh] = useState(0);
    const flexRef = useRef(null);
    const initialized = useEvent((ctl) => {
        flexRef.current = ctl;
        setRefresh(refresh + 1);
    });
    return (<main className="container-fluid">
      <GroupPanel className="group-panel" grid={flexRef.current} placeholder="Drag columns here to create groups"/>
      <FlexGrid initialized={initialized} itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
