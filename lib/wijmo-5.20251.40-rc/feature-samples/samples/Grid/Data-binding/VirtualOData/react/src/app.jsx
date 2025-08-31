import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from "@mescius/wijmo";
import * as wjcGrid from "@mescius/wijmo.grid";
import * as wjcOData from "@mescius/wijmo.odata";
import * as wjGrid from '@mescius/wijmo.react.grid';
import './app.css';
function App() {
    const [itemCount, setItemCount] = useState('');
    const [totalItemCount, setTotalItemCount] = useState('');
    const [orderDetails] = useState(new wjcOData.ODataCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Order_Details_Extendeds"));
    const [virtualOrderDetails] = useState(new wjcOData.ODataVirtualCollectionView("https://services.odata.org/Northwind/Northwind.svc", "Order_Details_Extendeds", {
        loaded: (sender, e) => {
            setTotalItemCount(wjcCore.format("{totalItemCount:n0} items", sender));
        }
    }));
    const gridInitialized = useEvent((flexgrid) => {
        flexgrid.formatItem.addHandler((s, e) => {
            // show row indices in row headers
            if (e.panel.cellType == wjcGrid.CellType.RowHeader) {
                e.cell.textContent = (e.row + 1).toString();
            }
        });
        flexgrid.loadedRows.addHandler((sender) => {
            setItemCount(wjcCore.format("{length:n0} items", sender.rows));
        });
    });
    const virtualGridInitialized = useEvent((flexgrid) => {
        flexgrid.formatItem.addHandler((s, e) => {
            // show row indices in row headers
            if (e.panel.cellType == wjcGrid.CellType.RowHeader) {
                e.cell.textContent = (e.row + 1).toString();
            }
        });
    });
    return (<main className="container-fluid">
      <div className="col-sm-6">
        <h4>ODataCollectionView</h4>
        <p>{itemCount}</p>
        <wjGrid.FlexGrid itemsSource={orderDetails} isReadOnly={true} initialized={gridInitialized}/>
      </div>

      <div className="col-sm-6">
        <h4>ODataVirtualCollectionView</h4>
        <p>{totalItemCount}</p>
        <wjGrid.FlexGrid itemsSource={virtualOrderDetails} isReadOnly={true} initialized={virtualGridInitialized}/>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
