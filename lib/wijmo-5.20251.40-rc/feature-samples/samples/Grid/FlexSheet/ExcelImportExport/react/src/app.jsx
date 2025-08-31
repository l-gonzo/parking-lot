import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.grid';
import * as wjGridSheet from '@mescius/wijmo.react.grid.sheet';
import './app.css';
import { data, countries, products } from './data';
function App() {
    const [fileName, setFileName] = useState('');
    const flexRef = useRef(null);
    const initializeFlexSheet = useEvent((flex) => {
        flexRef.current = flex;
        flex.deferUpdate(() => {
            let sheetIdx, sheetName, colIdx, rowIdx;
            // initialize the dataMap for the bound sheet.
            if (flex) {
                for (sheetIdx = 0; sheetIdx < flex.sheets.length; sheetIdx++) {
                    flex.selectedSheetIndex = sheetIdx;
                    sheetName = flex.selectedSheet.name;
                    if (sheetName === "Country") {
                        let column = flex.columns.getColumn("countryId");
                        if (column && !column.dataMap) {
                            column.dataMap = buildDataMap(countries);
                        }
                        column = flex.columns.getColumn("productId");
                        if (column && !column.dataMap) {
                            column.dataMap = buildDataMap(products);
                        }
                        column = flex.columns.getColumn("amount");
                        if (column) {
                            column.format = "c2";
                        }
                    }
                    else {
                        for (colIdx = 0; colIdx < flex.columns.length; colIdx++) {
                            for (rowIdx = 0; rowIdx < flex.rows.length; rowIdx++) {
                                flex.setCellData(rowIdx, colIdx, colIdx + rowIdx);
                            }
                        }
                    }
                }
                flex.selectedSheetIndex = 0;
            }
        });
    });
    // Load xlsx file to FlexSheet.
    const handleLoadClick = () => {
        let fileInput = document.getElementById("importFile");
        const files = fileInput.files;
        if (flexRef.current && files && files[0]) {
            flexRef.current.loadAsync(files[0]);
        }
    };
    // Save FlexSheet to xlsx file.
    const handleSaveClick = () => {
        let fileName;
        if (!!fileName) {
            fileName = fileName;
        }
        else {
            fileName = "FlexSheet.xlsx";
        }
        flexRef.current.saveAsync(fileName);
    };
    // build a data map from a string array using the indices as keys
    const buildDataMap = (items) => {
        let map = [];
        for (let i = 0; i < items.length; i++) {
            map.push({ key: i, value: items[i] });
        }
        return new wjcGrid.DataMap(map, "key", "value");
    };
    const handleFileNameChange = (name) => {
        setFileName(name.target.value);
    };
    return (<div className="container-fluid">
      <wjGridSheet.FlexSheet initialized={initializeFlexSheet}>
        <wjGridSheet.Sheet name="Country" itemsSource={data}/>
        <wjGridSheet.Sheet name="Unbound" rowCount={20} columnCount={9}/>
      </wjGridSheet.FlexSheet>
      <div className="form-inline well well-lg">
        <input type="file" className="form-control" id="importFile" accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"/>
        <button className="btn btn-default" onClick={handleLoadClick}>Load</button>
      </div>
      <div className="form-inline well well-lg">
        File Name:
        <input type="text" className="form-control" onChange={handleFileNameChange} value={fileName}/>
        <button className="btn btn-default" onClick={handleSaveClick}>Save</button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
