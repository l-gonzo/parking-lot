import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { Tooltip, toggleClass } from '@mescius/wijmo';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import './app.css';
import { data } from './data';
function App() {
    const initializeGrid = useEvent((flex) => {
        let tooltip = new Tooltip();
        flex.formatItem.addHandler((s, e) => {
            if (e.panel == s.cells) {
                let item = s.rows[e.row].dataItem, binding = s.columns[e.col].binding, note = item.notes ? item.notes[binding] : null;
                toggleClass(e.cell, 'wj-has-notes', note != null);
                if (note != null) {
                    tooltip.setTooltip(e.cell, '<b>Note:</b><br/>' + note);
                }
            }
        });
        // clear all tooltips when updating the view
        flex.updatingView.addHandler(() => {
            tooltip.dispose();
        });
    });
    return (<main className="container-fluid">
      <FlexGrid alternatingRowStep={0} lazyRender={false} initialized={initializeGrid} itemsSource={data}>
        <FlexGridColumn binding="country" header="Country"/>
        <FlexGridColumn binding="downloads" header="Downloads" format="n0"/>
        <FlexGridColumn binding="active" header="Active"/>
        <FlexGridColumn binding="sales" header="Sales" format="n0"/>
        <FlexGridColumn binding="expenses" header="Expenses" format="n0"/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
