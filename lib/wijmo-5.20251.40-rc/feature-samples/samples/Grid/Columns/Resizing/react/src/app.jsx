import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjcInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [state, setState] = React.useState({
        comboBoxData: ['None', 'Columns', 'Rows', 'Both', 'ColumnsAllCells', 'RowsAllCells', 'BothAllCells', 'ColumnsOverflow', 'RowsOverflow', 'BothOverflow', 'ColumnsAllCellsOverflow', 'RowsAllCellsOverflow', 'BothAllCellsOverflow'],
        currentComboText: "Column"
    });
    const comboRef = useRef(null);
    const flexGridRef = useRef(null);
    const initCombo = useEvent((combo) => {
        comboRef.current = combo;
    });
    const initializeGrid = useEvent((flexGrid) => {
        flexGridRef.current = flexGrid;
    });
    const onTextChanged = useEvent(() => {
        flexGridRef.current.allowResizing = comboRef.current.selectedValue;
        setState((prevState) => (Object.assign(Object.assign({}, prevState), { currentComboText: comboRef.current.selectedValue })));
    });
    return (<main className="container-fluid">
      <label>Column Resize Mode{' '}<span id="columnResize"></span>
        <wjcInput.ComboBox initialized={initCombo} itemsSource={state.comboBoxData} text={state.currentComboText} textChanged={onTextChanged}/>
      </label>
      <wjGrid.FlexGrid deferResizing={true} itemsSource={data} initialized={initializeGrid}>
        <wjGrid.FlexGridColumn header="ID" binding="id" width={80}/>
        <wjGrid.FlexGridColumn header="Country" binding="country"/>
        <wjGrid.FlexGridColumn header="Sales" binding="sales"/>
        <wjGrid.FlexGridColumn header="Expenses" binding="expenses"/>
      </wjGrid.FlexGrid>
      <div className="panel panel-warning">
        <div className="panel-heading">
          To resize multiple columns at once, select a range and press the control
          key while resizing one of the columns in the selected range.
        </div>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
