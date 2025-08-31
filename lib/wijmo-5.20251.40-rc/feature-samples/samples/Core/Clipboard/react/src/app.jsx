import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { Clipboard } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const [includeHeaders, setIncludeHeaders] = useState(true);
    const [hasHeaders, setHasHeaders] = useState(false);
    const copying = useEvent((s, e) => {
        setHasHeaders(includeHeaders);
        if (includeHeaders) {
            // copy text with headers and copyright notice to clipboard
            let text = s.getClipString(null, false, true, false);
            text = text + '\r\n(c) 2019 Grapecity Inc';
            // put text with headers on the clipboard
            Clipboard.copy(text);
            // prevent the grid from overwriting our clipboard content
            e.cancel = true;
        }
    });
    const pasting = useEvent((sender, args) => {
        if (hasHeaders) {
            args.cancel = true;
        }
    });
    return (<div className="container-fluid">
      <label>
        Include Headers{' '}
        <input type="checkbox" defaultChecked={true} onChange={e => setIncludeHeaders(e.target.checked)}/>
      </label>
      <FlexGrid itemsSource={data} copying={copying} pasting={pasting}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
