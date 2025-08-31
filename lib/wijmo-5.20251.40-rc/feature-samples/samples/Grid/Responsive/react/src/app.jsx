import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import './app.css';
function App() {
    const [defaultRowHeight, setDefaultRowHeight] = useState(0);
    const flexRef = useRef(null);
    const initializeGrid = useEvent((flex) => {
        flex.formatItem.addHandler((s, e) => {
            // show company summary on narrow layout
            if (e.panel == s.cells && e.col == 0) {
                let html = wjcCore.format('<div class="item-header">{CompanyName}</div>' +
                    '<div class="item-detail">{ContactName}, {ContactTitle}</div>' +
                    '<div class="item-detail">{Address}, {City}, {Country}</div>', s.rows[e.row].dataItem);
                e.cell.innerHTML = html;
            }
        });
        flexRef.current = flex;
        wjcCore.httpRequest("https://services.odata.org/Northwind/Northwind.svc/Customers?$format=json", {
            success: xhr => {
                let response = JSON.parse(xhr.responseText);
                flexRef.current.itemsSource = response.value;
                updateGridLayout();
            }
        });
        setDefaultRowHeight(flexRef.current.rows.defaultSize);
        flexRef.current.addEventListener(window, "resize", updateGridLayout);
    });
    const updateGridLayout = useEvent(() => {
        // show/hide columns
        const flex = flexRef.current;
        let narrow = flex.hostElement.clientWidth < 600;
        flex.columns.forEach((col) => {
            col.visible = col.index == 0 ? narrow : !narrow;
        });
        // make rows taller on phone layout
        flex.rows.defaultSize =
            defaultRowHeight * (narrow ? 3 : 1);
        // hide column headers on narrow layouts
        flex.headersVisibility = narrow
            ? wjGrid.HeadersVisibility.None
            : wjGrid.HeadersVisibility.Column;
    });
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid headersVisibility="Column" initialized={initializeGrid}>
        <wjcGrid.FlexGridColumn header="Company" visible={false} width="*" isReadOnly={true} allowDragging={false}/>
        <wjcGrid.FlexGridColumn binding="CompanyName" header="Company Name" width="20*"/>
        <wjcGrid.FlexGridColumn binding="ContactName" header="Contact Name" width="15*"/>
        <wjcGrid.FlexGridColumn binding="ContactTitle" header="Contact Title" width="20*"/>
        <wjcGrid.FlexGridColumn binding="Address" header="Address" width="20*"/>
        <wjcGrid.FlexGridColumn binding="City" header="City" width="10*"/>
        <wjcGrid.FlexGridColumn binding="Country" header="Country" width="15*"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
