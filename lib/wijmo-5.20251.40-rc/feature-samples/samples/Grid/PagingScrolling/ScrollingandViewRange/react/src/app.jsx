import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const flexRef = useRef(null);
    const initializeGrid = useEvent((flex) => {
        flexRef.current = flex;
    });
    const scrollIntoView = () => {
        flexRef.current.scrollIntoView(100, -1);
    };
    const scrollToTop = () => {
        // get cell rect, adjust scrollPosition.y to bring it to the top
        let rc = flexRef.current.cells.getCellBoundingRect(100, 0, true);
        flexRef.current.scrollPosition = new wjcCore.Point(flexRef.current.scrollPosition.x, -rc.top);
    };
    return (<main className="container-fluid">
      <button onClick={scrollIntoView} className="btn btn-default">
        Scroll Row 100 Into View
      </button>
      <button onClick={scrollToTop} className="btn btn-default">
        Set Top Cell to Row 100
      </button>
      <wjcGrid.FlexGrid itemsSource={data} initialized={initializeGrid}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
