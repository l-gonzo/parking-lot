import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import React, { useEffect, useRef, useState } from 'react';
import * as ReactDOM from 'react-dom/client';
import { ComboBox, InputNumber, InputDate, AutoComplete, MultiAutoComplete, MultiSelect } from '@mescius/wijmo.react.input';
import { RadialGauge } from '@mescius/wijmo.react.gauge';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { CellRangeEventArgs } from '@mescius/wijmo.grid';
import { UndoStack } from '@mescius/wijmo.undo';
import './app.css';
import { colors, countries, names, data } from './data';
function App() {
    const [canUndo, setCanUndo] = useState(false);
    const [canRedo, setCanRedo] = useState(false);
    const [actionCount, setActionCount] = useState(0);
    const undoStackRef = useRef(null);
    const gridRef = useRef(null);
    const countryCombo = useRef(null);
    const inputNumber = useRef(null);
    const inputDate = useRef(null);
    const colorCombo = useRef(null);
    const autoComplete = useRef(null);
    const multiAutoComplete = useRef(null);
    const gauge = useRef(null);
    // enable undo/redo for the form
    useEffect(() => {
        undoStackRef.current = new UndoStack('#undoable-form', {
            maxActions: 50,
            stateChanged: (s) => {
                setCanUndo(s.canUndo);
                setCanRedo(s.canRedo);
                setActionCount(s.actionCount);
            }
        });
        countryCombo.current.control.selectedIndex = -1;
        inputNumber.current.control.value = null;
        inputDate.current.control.value = null;
        colorCombo.current.control.selectedIndex = -1;
        autoComplete.current.control.selectedIndex = -1;
        gauge.current.control.value = 50;
    }, []);
    return (<div className="container-fluid">
    {/* undo toolbar */}
    <div className="toolbar">
      <button id="undo" className="btn btn-primary" disabled={!canUndo} onClick={() => { var _a; return (_a = undoStackRef.current) === null || _a === void 0 ? void 0 : _a.undo(); }}>
        <span className="arrow">&#x21B6;</span> Undo (ctrl+Z)
      </button>{' '}
      <button id="redo" className="btn btn-primary" disabled={!canRedo} onClick={() => { var _a; return (_a = undoStackRef.current) === null || _a === void 0 ? void 0 : _a.redo(); }}>
        <span className="arrow">&#x21B7;</span> Redo (ctrl+Y)
      </button>{' '}
      <button className="btn" disabled>
        Action Count: {actionCount}
      </button>{' '}
      <button id="clear" className="btn btn-default" disabled={!actionCount} onClick={() => { var _a; return (_a = undoStackRef.current) === null || _a === void 0 ? void 0 : _a.clear(); }}>
        Clear Undo/Redo Stack
      </button>
    </div>
    {/* undoable form */}
    <form id="undoable-form">
      <div className="row">
        {/* HTML input elements */}
        <div className="col-md-5">
          <h3>HTML Input Elements</h3>
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input id="firstName" className="form-control" placeholder="First Name"/>
          </div>
          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input id="lastName" className="form-control" placeholder="Last Name"/>
          </div>
          <div className="form-group">
            <label htmlFor="select">Select</label>
            <select id="select" className="form-control" defaultValue={"value2"}>
              <option value="value1">Apples</option>
              <option value="value2">Oranges</option>
              <option value="value3">Grapes</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="area">TextArea</label>
            <textarea id="area" className="form-control" placeholder="textarea"></textarea>
          </div>
          <div className="form-group label-indent">
            <label className="checkbox-inline">
              <input type="checkbox" value="red" defaultChecked={true}/> Red
            </label>
            <label className="checkbox-inline">
              <input type="checkbox" value="green"/> Green
            </label>
            <label className="checkbox-inline">
              <input type="checkbox" value="blue"/> Blue
            </label>
          </div>
          <div className="form-group label-indent">
            <label className="radio-inline">
              <input type="radio" name="radio" value="hot" defaultChecked={true}/> Hot
            </label>
            <label className="radio-inline">
              <input type="radio" name="radio" value="cold"/> Cold
            </label>
            <label className="radio-inline">
              <input type="radio" name="radio" value="medium"/> Medium
            </label>
          </div>
        </div>
        {/* Wijmo controls */}
        <div className="col-md-7">
          <h3>Wijmo Controls</h3>
          <div className="form-group">
            <label htmlFor="country">Country</label>
            <ComboBox ref={countryCombo} id="country" placeholder="Country" itemsSource={countries} isRequired={false}/>
          </div>
          <div className="form-group">
            <label htmlFor="amount">Amount</label>
            <InputNumber ref={inputNumber} id="amount" placeholder="Amount" format="c2" min={0} step={10} isRequired={false}/>
          </div>
          <div className="form-group">
            <label htmlFor="date">Date</label>
            <InputDate ref={inputDate} id="date" placeholder="Date" isRequired={false}/>
          </div>
          <div className="form-group">
            <label htmlFor="color" title="ComboBox">Color</label>
            <ComboBox ref={colorCombo} id="color" itemsSource={colors} isRequired={false}/>
          </div>
          <div className="form-group">
            <label htmlFor="ac" title="AutoComplete">Color</label>
            <AutoComplete ref={autoComplete} id="ac" itemsSource={colors}/>
          </div>
          <div className="form-group">
            <label htmlFor="colors" title="MultiSelect">Colors</label>
            <MultiSelect id="colors" itemsSource={colors}/>
          </div>
          <div className="form-group">
            <label htmlFor="mac" title="MultiAutoComplete">Colors</label>
            <MultiAutoComplete id="mac" itemsSource={colors} selectedIndex={-1}/>
          </div>
          <div className="form-group">
            <label htmlFor="gauge">Gauge</label>
            <RadialGauge ref={gauge} thickness={.2} min={0} max={100} isReadOnly={false} tickSpacing={10} showTicks={true} showText="Value" needleShape="Outer" needleLength="Inner"/>
          </div>
          <div className="form-group">
            <label htmlFor="grid">Grid</label>
            <FlexGrid id="grid" anchorCursor={true} frozenColumns={2} allowAddNew={true} allowDelete={true} itemsSource={data} initialized={(s) => {
            // save reference to grid
            gridRef.current = s;
            // add data maps to some columns
            let col = s.getColumn('name');
            col.dataMap = names;
            col.dataMap.isEditable = true;
            col = s.getColumn('country');
            col.dataMap = countries;
        }}/>
            <button type="button" id="add-row" className="btn btn-primary" onClick={(e) => {
            let g = gridRef.current;
            if (g) {
                let view = g.editableCollectionView, newItem = view.addNew();
                g.focus();
                newItem.id = -1;
                newItem.name = 'new item';
                newItem.active = true;
                g.onRowAdded(new CellRangeEventArgs(g.cells, g.selection)); // create undoable action
                view.commitNew();
            }
            e.preventDefault(); // don't submit the form
        }}>
              Add Row in Code
            </button>{' '}
            <button type="button" id="del-row" className="btn btn-primary" onClick={(e) => {
            let g = gridRef.current;
            if (g) {
                let view = g.editableCollectionView;
                g.focus();
                if (view.items.length) {
                    let sel = g.selection;
                    if (sel.row > -1) {
                        let item = g.rows[sel.row].dataItem;
                        g.onDeletingRow(new CellRangeEventArgs(g.cells, g.selection)); // create undoable action
                        view.remove(item);
                    }
                }
            }
            e.preventDefault(); // don't submit the form
        }}>
              Delete Row in Code
            </button>{' '}
            <label>
              New Row At Top{' '}
              <input id="nr-top" className="wj-no-undo" type="checkbox" onChange={e => {
            if (gridRef.current) {
                gridRef.current.newRowAtTop = e.target.checked;
            }
        }}/>
            </label>
          </div>
        </div>
      </div>
    </form>
  </div>);
}
setTimeout(() => {
    const container = document.getElementById('app');
    if (container) {
        const root = ReactDOM.createRoot(container);
        root.render(<App />);
    }
}, 100);
