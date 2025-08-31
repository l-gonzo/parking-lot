import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import * as wjcInput from '@mescius/wijmo.react.input';
import './app.css';
import { data } from './data';
function App() {
    const [state, setState] = useState({
        comboBoxData: ['None', 'Cell', 'CellRange', 'Row', 'RowRange', 'ListBox'],
        currentSelection: null,
        currentComboText: "CellRange"
    });
    const comboRef = useRef(null);
    const flexGridRef = useRef(null);
    const initCombo = useEvent((combo) => {
        comboRef.current = combo;
    });
    const initializeGrid = useEvent((flexGrid) => {
        flexGridRef.current = flexGrid;
        flexGrid.onSelectionChanged(null);
    });
    const onTextChanged = useEvent(() => {
        flexGridRef.current.selectionMode = wjcCore.asEnum(comboRef.current.selectedIndex, wjGrid.SelectionMode);
        setState((prevState) => (Object.assign(Object.assign({}, prevState), { currentComboText: wjcCore.asEnum(comboRef.current.selectedIndex, wjGrid.SelectionMode) })));
    });
    const onSelectionChanged = useEvent(() => {
        setState((prevState) => (Object.assign(Object.assign({}, prevState), { currentSelection: wjcCore.format("({row},{col})-({row2},{col2})", flexGridRef.current.selection) })));
    });
    const onRefreshClick = () => {
        flexGridRef.current.collectionView.refresh();
    };
    const onSelectClick = () => {
        comboRef.current.text = "CellRange";
        flexGridRef.current.selection = new wjGrid.CellRange(0, 0, 1, 1);
    };
    const onListSelectClick = () => {
        comboRef.current.text = "ListBox";
        flexGridRef.current.select(0, 0);
        [0, 2, 4].forEach((index) => {
            flexGridRef.current.rows[index].isSelected = true;
        });
    };
    return (<main className="container-fluid">
      <label>selectionMode{' '}<span id="selectionMode"></span>
        <wjcInput.ComboBox initialized={initCombo} itemsSource={state.comboBoxData} text={state.currentComboText} textChanged={onTextChanged}/>
      </label>
      <wjcGrid.FlexGrid alternatingRowStep={0} itemsSource={data} initialized={initializeGrid} selectionChanged={onSelectionChanged}/>
      <p>
        Current selection: <span id="currSel">{state.currentSelection}</span>.
      </p>
      <div>
        <button className="btn btn-default" onClick={onSelectClick}>Select the first four cells</button>
        <button className="btn btn-default" onClick={onListSelectClick}>Select rows 0, 2, and 4</button>
      </div>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
