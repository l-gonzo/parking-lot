import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
import { countries, customers, data } from './data';
function App() {
    const [customerMap, setCustomerMap] = useState(null);
    const mainGrid = useRef(null);
    const mainGridInitialized = useEvent((grid) => {
        mainGrid.current = grid;
    });
    const dataMapGridInitialized = useEvent((flexGrid) => {
        setCustomerMap(new wjcGrid.DataMap(customers, 'id', 'name'));
        flexGrid.rowEditEnded.addHandler(() => {
            const column = mainGrid.current.getColumn('customer');
            if (column) {
                column.dataMap = new wjcGrid.DataMap(customers, 'id', 'name');
            }
            mainGrid.current.refresh(); // update customer names on the main grid
        });
    });
    return (<main className="container-fluid">
      <wjGrid.FlexGrid initialized={mainGridInitialized} itemsSource={data}>
        <wjGrid.FlexGridColumn header="Customer" binding="customer" width="1.5*" dataMap={customerMap}/>
        <wjGrid.FlexGridColumn header="Country" binding="country" width="*" dataMap={countries}/>
        <wjGrid.FlexGridColumn header="Downloads" binding="downloads" width="*" format="n0"/>
        <wjGrid.FlexGridColumn header="Sales" binding="sales" width="*" format="n0"/>
        <wjGrid.FlexGridColumn header="Expenses" binding="expenses" width="*" format="n0"/>
      </wjGrid.FlexGrid>
      <p>
        And here is another grid showing all the customers.
        If you edit their names, you will see the change in the
        top grid:
      </p>
      <wjGrid.FlexGrid initialized={dataMapGridInitialized} itemsSource={customers}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
