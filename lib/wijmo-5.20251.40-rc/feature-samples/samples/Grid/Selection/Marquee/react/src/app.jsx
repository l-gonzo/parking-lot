import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const [showMarquee, setShowMarquee] = useState(true);
    const flexRef = useRef(null);
    const initGrid = useEvent((flex) => {
        flexRef.current = flex;
    });
    const gridGetFocus = () => {
        flexRef.current.focus();
    };
    const gridShowMarquee = (e) => {
        setShowMarquee(e.target.checked);
    };
    const showCustomMarquee = (e) => {
        wjcCore.toggleClass(flexRef.current.hostElement, 'customMarquee', e.target.checked);
        flexRef.current.invalidate();
        flexRef.current.focus();
    };
    const highlightActive = (e) => {
        wjcCore.toggleClass(flexRef.current.hostElement, 'highlightActive', e.target.checked);
        flexRef.current.focus();
    };
    return (<main className="container-fluid">
      <label>
        Show Marquee
        <input checked={showMarquee} onChange={gridShowMarquee} onClick={gridGetFocus} type="checkbox"/>
      </label>
      <br />
      <label>
        Custom Marquee
        <input onClick={showCustomMarquee} type="checkbox"/>
      </label>
      <br />
      <label>
        Highlight Active Cell
        <input onClick={highlightActive} type="checkbox"/>
      </label>
      <wjcGrid.FlexGrid initialized={initGrid} alternatingRowStep={0} showSelectedHeaders={'All'} showMarquee={showMarquee} itemsSource={data}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
