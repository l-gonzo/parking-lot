import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as gridPdf from '@mescius/wijmo.grid.pdf';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjcGauge from '@mescius/wijmo.react.gauge';
import './app.css';
import { data } from './data';
function App() {
    const [progress, setProgress] = useState(0);
    const flexGridRef = useRef(null);
    const workerRef = useRef(null);
    const initializeGrid = useEvent((source) => {
        flexGridRef.current = source;
    });
    const handleExport = () => {
        cancel();
        workerRef.current = loadWorker('./export-grid.js', () => {
            if (workerRef.current && flexGridRef.current) {
                gridPdf.PdfWebWorkerClient.exportGrid(workerRef.current, flexGridRef.current, 'FlexGrid.pdf', {
                    scaleMode: gridPdf.ScaleMode.PageWidth,
                    styles: {
                        cellStyle: {
                            backgroundColor: '#ffffff',
                            borderColor: '#c6c6c6'
                        },
                        altCellStyle: {
                            backgroundColor: '#f9f9f9'
                        },
                        groupCellStyle: {
                            backgroundColor: '#dddddd'
                        },
                        headerCellStyle: {
                            backgroundColor: '#eaeaea'
                        }
                    }
                }, undefined, progress => setProgress(progress * 100));
            }
        });
    };
    const cancel = () => {
        if (workerRef.current) {
            workerRef.current.terminate();
        }
        setProgress(0);
    };
    // Creates a web worker that executes a module from the specified URL.
    const loadWorker = (url, ready) => {
        let worker = new Worker('src/workers/worker-loader.js');
        //
        worker.addEventListener('message', (e) => {
            if (e.data === '#ready#') {
                ready();
            }
        });
        //
        worker.postMessage({ url: url });
        //
        return worker;
    };
    //
    useEffect(() => {
        if (workerRef.current) {
            workerRef.current.terminate();
        }
    }, []);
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
          <button className="btn btn-default" onClick={cancel}>Cancel</button>
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
