import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import { MultiRow } from '@mescius/wijmo.react.grid.multirow';
import { TransposedMultiRow } from '@mescius/wijmo.react.grid.transposedmultirow';
import './app.css';
import { data } from './data';
function App() {
    const [currentLayout, setCurrentLayout] = useState(data.layoutDefs.currentItem);
    const trnMultirowRef = useRef(null);
    const initializeGrid = useEvent((trnMultirow) => {
        trnMultirowRef.current = trnMultirow;
        data.layoutDefs.currentChanged.addHandler(() => {
            setCurrentLayout(data.layoutDefs.currentItem);
        });
    });
    const exportToExcel = () => {
        if (trnMultirowRef.current) {
            wjGridXlsx.FlexGridXlsxConverter.saveAsync(trnMultirowRef.current, {
                includeRowHeaders: true
            }, 'FlexGrid.xlsx');
        }
    };
    const exportToPdf = () => {
        if (trnMultirowRef.current) {
            wjGridPdf.FlexGridPdfConverter.export(trnMultirowRef.current, 'FlexGrid.pdf', {
                documentOptions: {
                    pageSettings: {
                        layout: wjPdf.PdfPageOrientation.Landscape
                    }
                },
                scaleMode: wjGridPdf.ScaleMode.ActualSize
            });
        }
    };
    return (<div className="container-fluid">
      <label>
        Layout option:
        <wjInput.ComboBox itemsSource={data.layoutDefs} displayMemberPath="name"/>
      </label>
      <p>{currentLayout.descriptions.main}</p>
      <label>Transposed MultiRow</label>
      <p>{currentLayout.descriptions.transposedView}</p>
      <TransposedMultiRow itemsSource={data.orders} layoutDefinition={currentLayout.def} initialized={initializeGrid}/>
      <div>
        <button onClick={exportToExcel} className="btn btn-default">Export To Excel</button>
        <button onClick={exportToPdf} className="btn btn-default">Export To PDF</button>
      </div>
      <label>Ordinary MultiRow</label>
      <p>{currentLayout.descriptions.ordinaryView}</p>
      <MultiRow itemsSource={data.orders} layoutDefinition={currentLayout.def}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
