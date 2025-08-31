import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as gridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjcGauge from '@mescius/wijmo.react.gauge';
import './app.css';
import { data } from './data';
gridXlsx.FlexGridXlsxConverter._stopExportsOnGridChange = false;
function App() {
    const [progress, setProgress] = useState(0);
    const flexRef = useRef(null);
    const initializeGrid = useEvent((source) => {
        flexRef.current = source;
    });
    const handleExport = () => {
        if (flexRef.current) {
            gridXlsx.FlexGridXlsxConverter.saveAsync(flexRef.current, {}, 'FlexGrid.xlsx', undefined, undefined, progress => setProgress(progress), true);
        }
    };
    const handleCancel = () => {
        gridXlsx.FlexGridXlsxConverter.cancelAsync(() => setProgress(0));
    };
    return (<main className="container-fluid">
      <wjcGrid.FlexGrid className="grid" autoGenerateColumns={false} itemsSource={data} initialized={initializeGrid}>
        <wjcGrid.FlexGridColumn header="ID" binding="id"/>
        <wjcGrid.FlexGridColumn header="Country" binding="country"/>
        <wjcGrid.FlexGridColumn header="Product" binding="product"/>
        <wjcGrid.FlexGridColumn header="Amount" binding="amount" format="c"/>
        <wjcGrid.FlexGridColumn header="Pending" binding="amount2" format="c2"/>
        <wjcGrid.FlexGridColumn header="Discount" binding="discount" format="p1"/>
        <wjcGrid.FlexGridColumn header="Active" binding="active"/>
      </wjcGrid.FlexGrid>
      <div className="row">
        <div className="col-md-6 col-xs-12 well well-sm">
          <wjcGauge.LinearGauge isReadOnly={true} min={0} max={100} value={progress} showText={"Value"}/>
          <button className="btn btn-default" onClick={handleExport}>Export</button>
          <button className="btn btn-default" onClick={handleCancel}>Cancel</button>
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
