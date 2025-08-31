import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid, FlexGridColumn } from '@mescius/wijmo.react.grid';
import { GroupRow } from '@mescius/wijmo.grid';
import { CollectionView, PropertyGroupDescription, Globalize, toggleClass } from '@mescius/wijmo';
import './app.css';
import { data } from './data';
const view = new CollectionView(data, {
    groupDescriptions: [
        new PropertyGroupDescription('Grand Total', () => ''),
        'country'
    ]
});
function App() {
    const initializedGrid = useEvent((flex) => {
        flex.itemsSource = view;
        // start collapsed
        flex.collapseGroupsToLevel(1);
        // custom cell calculation
        flex.formatItem.addHandler((s, e) => {
            // cells and column footer panels only
            if (e.panel == s.cells) {
                // get row, column, and data item (or group description)
                let r = s.rows[e.row], c = s.columns[e.col], item = s.rows[e.row].dataItem, group = r instanceof GroupRow ? item : null, negative = false; // assume value is not negative
                // calculate profit
                if (c.binding == 'profit') {
                    let profit = group
                        ? group.getAggregate('Sum', 'sales') - group.getAggregate('Sum', 'expenses')
                        : item.sales - item.expenses;
                    e.cell.textContent = Globalize.format(profit, c.format);
                    negative = profit < 0;
                }
                // update 'negative' class on cell
                toggleClass(e.cell, 'negative', negative);
            }
        });
    });
    return (<main className="container-fluid">
      <FlexGrid initialized={initializedGrid}>
        <FlexGridColumn binding="id" header="ID" width={60} isReadOnly={true}/>
        <FlexGridColumn binding="country" header="Country"/>
        <FlexGridColumn binding="product" header="Product"/>
        <FlexGridColumn binding="sales" header="Sales" aggregate="Sum"/>
        <FlexGridColumn binding="expenses" header="Expenses" aggregate="Sum"/>
        <FlexGridColumn binding="profit" header="Profit" dataType={2} isReadOnly={true} allowSorting={false}/>
      </FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
