import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef, useState } from 'react';
import useEvent from 'react-use-event-hook';
import { FlexGrid } from '@mescius/wijmo.react.grid';
import { ComboBox } from '@mescius/wijmo.react.input';
import { CellRange, CellType } from '@mescius/wijmo.grid';
import * as wjGridStyle from "@mescius/wijmo.grid.style";
import './app.css';
import { data } from './data';
function App() {
    const [flexGridStyle, setFlexGridStyle] = useState(null);
    const styleObject1 = {
        'background-color': 'yellow',
        'font-size': '18px'
    };
    const styleObject2 = {
        'color': 'red'
    };
    const comboData = ['Inline', 'Class-based'];
    const flexRef = useRef(null);
    const comboRef = useRef(null);
    const flexInitialized = useEvent((flexgrid) => {
        flexRef.current = flexgrid;
        flexRef.current.formatItem.addHandler((s, e) => {
            if (e.panel.cellType == CellType.RowHeader)
                e.cell.innerHTML = e.row.toString();
        });
        let gridStyle = new wjGridStyle.FlexGridStyle(flexRef.current);
        setFlexGridStyle(gridStyle);
    });
    const comboInitialized = useEvent((combobox) => {
        comboRef.current = combobox;
    });
    const toggleClass = () => {
        flexGridStyle.toggleClass(flexRef.current.selection, 'myStyle1');
    };
    const toggleClassOnHeaders = () => {
        flexGridStyle.toggleClass(new CellRange(0, 0, 1, 1), 'myStyle1', flexRef.current.columnHeaders);
        flexGridStyle.toggleClass(new CellRange(0, 0, 4, 0), 'myStyle1', flexRef.current.rowHeaders);
    };
    const applyStyle = () => {
        if (comboRef.current.selectedIndex == 0)
            flexGridStyle.applyStyle(flexRef.current.selection, styleObject1);
        else
            flexGridStyle.applyStyle(flexRef.current.selection, styleObject2, flexRef.current.cells, false);
    };
    const removeStyle = () => {
        flexGridStyle.removeStyle(flexRef.current.selection, styleObject1);
        flexGridStyle.removeStyle(flexRef.current.selection, styleObject2);
    };
    const clearAllStyles = () => {
        flexGridStyle.clearAllStyles();
    };
    const clearRangeStyles = () => {
        flexGridStyle.clearAllStyles(flexRef.current.selection);
    };
    return (<main className="container-fluid">
    <div className="col-md-4">
      <div className="panel-group">
        <div className="panel panel-default">
          <div className="panel-heading">
            <h4 className="panel-title">
              Toggle Class
            </h4>
          </div>
          <div className="panel-body">
            <ul className="list-inline">
              <li>
                <button className="btn btn-default" id="applyStyle1" onClick={toggleClass}>Toggle Class on Selection</button>
              </li>
              <li>
                <button className="btn btn-default" id="applyStyle4" onClick={toggleClassOnHeaders}>Toggle Class on Headers</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div className="col-md-4">
      <div className="panel-group">
        <div className="panel panel-default">
          <div className="panel-heading">
            <h4 className="panel-title">
              Apply & Remove Styles
            </h4>
          </div>
          <div className="panel-body">
            <ul className="list-inline">
              <li>
                <ComboBox id="combo" itemsSource={comboData} initialized={comboInitialized}/>
              </li>
              <li>
                <button className="btn btn-default" id="applyStyle2" onClick={applyStyle}>Apply</button>
              </li>
              <li>
                <button className="btn btn-default" id="removeStyle2" onClick={removeStyle}>Remove</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div className="col-md-4">
      <div className="panel-group">
        <div className="panel panel-default">
          <div className="panel-heading">
            <h4 className="panel-title">
              Clear Styles
            </h4>
          </div>
          <div className="panel-body">
            <ul className="list-inline">
              <li>
                <button className="btn btn-default" id="clearAllStyles1" onClick={clearRangeStyles}>Clear all styles from selection</button>
              </li>
              <li>
                <button className="btn btn-default" id="clearAllStyles2" onClick={clearAllStyles}>Clear all styles from Grid</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <br />
    <FlexGrid initialized={flexInitialized} itemsSource={data}>
    </FlexGrid>
  </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
