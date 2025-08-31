import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { FlexGridFilter } from '@mescius/wijmo.react.grid.filter';
import './app.css';
import { data } from './data';
function App() {
    const [showIncludeSelection, setShowIncludeSelection] = useState(false);
    const [logText, setLogText] = useState('');
    let sortingText = useRef(null);
    const sortingCol = (s, e) => {
        let col = s.columns[e.col];
        sortingText.current = 'SortingColumn event fired on ' + col.header + ' column';
    };
    const sortedCol = (s, e) => {
        let col = s.columns[e.col];
        let txt = sortingText.current + '<br> SortedColumn event fired on ' + col.header + ' column';
        setLogText(txt);
    };
    return (<main className="container-fluid">
      <div>
        <input type="checkbox" onChange={() => { setShowIncludeSelection(!showIncludeSelection); }}/>
        <label>Show include selection option in value filter</label>
      </div>
      <div className="log" dangerouslySetInnerHTML={{ __html: logText }}></div>
      <FlexGrid itemsSource={data} sortingColumn={sortingCol} sortedColumn={sortedCol}>
        <FlexGridFilter showIncludeSelection={showIncludeSelection}/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
