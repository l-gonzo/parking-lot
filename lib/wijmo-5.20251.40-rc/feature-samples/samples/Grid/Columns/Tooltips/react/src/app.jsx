import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { Tooltip, PopupPosition } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
function App() {
    const hdrTips = useRef(new Tooltip({
        position: PopupPosition.RightTop,
        showAtMouse: true,
        showDelay: 600,
        cssClass: 'hdr-tip'
    }));
    return (<main className="container-fluid">
      <FlexGrid itemsSource={data} loadingRows={() => hdrTips.current.dispose()} formatItem={(s, e) => {
            if (e.panel == s.columnHeaders) {
                hdrTips.current.setTooltip(e.cell, 'this is column<br/>' +
                    '<span class="col-header">' + e.getColumn().header + '</span>');
            }
        }}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
