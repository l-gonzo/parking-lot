import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjInput from '@mescius/wijmo.react.input';
import * as wjGridSheet from '@mescius/wijmo.react.grid.sheet';
import './app.css';
import { getTableData } from './data';
function App() {
    const [count, setCount] = useState(0);
    const [flex, setFlex] = useState(null);
    const [cboTableStyles, setCboTableStyles] = useState(null);
    const [tableStyleNames, setTableStyleNames] = useState([]);
    const [selectedTable, setSelectedTable] = useState(null);
    const forceUpdate = () => setCount(count + 1);
    const initializeFlexSheet = useEvent((flex) => {
        let tableStyle, table, i;
        for (i = 1; i <= 21; i++) {
            tableStyleNames.push("TableStyleLight" + i);
        }
        for (i = 1; i <= 28; i++) {
            tableStyleNames.push("TableStyleMedium" + i);
        }
        for (i = 1; i <= 11; i++) {
            tableStyleNames.push("TableStyleDark" + i);
        }
        tableStyle = flex.getBuiltInTableStyle("TableStyleDark9");
        table = flex.selectedSheet.addTableFromArray(2, 1, getTableData(10), null, "Table1", tableStyle, { showTotalRow: true });
        flex.selectionChanged.addHandler((sender, args) => {
            let selection = args.range;
            if (selection.isValid) {
                getSelectedTable(selection, flex);
            }
            else {
                setSelectedTable(null);
            }
        });
        flex.updatedLayout.addHandler(() => {
            if (flex.selection && flex.selection.isValid) {
                getSelectedTable(flex.selection, flex);
            }
            else {
                setSelectedTable(null);
            }
        });
        setFlex(flex);
    });
    const cboTableStylesInit = (cboTableStyles) => {
        cboTableStyles.selectedIndexChanged.addHandler(() => {
            // apply the table style for the selected table
            if (selectedTable) {
                let tableStyle = flex.getBuiltInTableStyle(cboTableStyles.selectedValue);
                selectedTable.style = tableStyle;
            }
        });
        if (selectedTable) {
            cboTableStyles.selectedValue = selectedTable.style.name;
        }
        setCboTableStyles(cboTableStyles);
    };
    const getSelectedTable = (selection, flexSheet) => {
        setSelectedTable(flexSheet.selectedSheet.findTable(selection.row, selection.col));
        if (selectedTable && cboTableStyles) {
            var tableStyle = flexSheet.getBuiltInTableStyle(selectedTable.style.name);
            if (tableStyle) {
                cboTableStyles.selectedValue = tableStyle.name;
            }
        }
    };
    const change = (index) => {
        switch (index) {
            case 0:
                selectedTable.showHeaderRow = !selectedTable.showHeaderRow;
                break;
            case 1:
                selectedTable.showTotalRow = !selectedTable.showTotalRow;
                break;
            case 2:
                selectedTable.showBandedRows = !selectedTable.showBandedRows;
                break;
            case 3:
                selectedTable.showBandedColumns = !selectedTable.showBandedColumns;
                break;
            case 4:
                selectedTable.alterFirstColumn = !selectedTable.alterFirstColumn;
                break;
            case 5:
                selectedTable.alterLastColumn = !selectedTable.alterLastColumn;
                break;
        }
        forceUpdate();
    };
    const renderDiv = () => {
        if (!selectedTable) {
            return;
        }
        return (<div className="well well-lg">
        <h4>Table Style Options</h4>
        <div>
          <label>
            <input className="form-check-input" type="checkbox" checked={selectedTable.showHeaderRow} onChange={() => change(0)}/>
            Header Row
          </label>
          <label>
            <input className="form-check-input" type="checkbox" checked={selectedTable.showTotalRow} onChange={() => change(1)}/>
            Total Row
          </label>
        </div>
        <div>
          <label>
            <input className="form-check-input" type="checkbox" checked={selectedTable.showBandedRows} onChange={() => change(2)}/>
            Banded Rows
          </label>
          <label>
            <input className="form-check-input" type="checkbox" checked={selectedTable.showBandedColumns} onChange={() => change(3)}/>
            Banded Columns
          </label>
        </div>
        <div>
          <label>
            <input className="form-check-input" type="checkbox" checked={selectedTable.alterFirstColumn} onChange={() => change(4)}/>
            First Column
          </label>
          <label>
            <input className="form-check-input" type="checkbox" checked={selectedTable.alterLastColumn} onChange={() => change(5)}/>
            Last Column
          </label>
        </div>
        <div>
          <label style={{ width: "auto" }}>Built-in Styles:</label>
          <wjInput.ComboBox itemsSource={tableStyleNames} isEditable={false} initialized={cboTableStylesInit}/>
        </div>
      </div>);
    };
    return (<div className="container-fluid">
      <wjGridSheet.FlexSheet initialized={initializeFlexSheet}>
        <wjGridSheet.Sheet name="Table" rowCount={20} columnCount={7}/>
      </wjGridSheet.FlexSheet>
      {renderDiv()}
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
