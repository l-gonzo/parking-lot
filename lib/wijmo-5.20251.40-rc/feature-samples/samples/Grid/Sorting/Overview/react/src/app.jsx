import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useEffect, useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
function App() {
    const flexRef = useRef(null);
    const cboFlexGridSortOrderRef = useRef(null);
    const cboColumnsRef = useRef(null);
    const cboColumnSortOrderRef = useRef(null);
    const colListRef = useRef(null);
    const flexInitialized = useEvent((flexgrid) => {
        flexRef.current = flexgrid;
    });
    useEffect(() => {
        cboFlexGridSortOrderRef.current.value = wjGrid.SortOrder[flexRef.current.sortOrder];
        for (let c = 0; c < flexRef.current.columns.length; c++) {
            let col = flexRef.current.columns[c];
            if (col.allowSorting) {
                cboColumnsRef.current.options.add(new Option(col.header, c.toString()));
            }
            let sortOrder = flexRef.current.columns[c].sortOrder == null ? col.allowSorting ? 'Default' : 'null' : wjGrid.SortOrder[flexRef.current.columns[c].sortOrder];
            let li = document.createElement('li');
            let liContent = document.createElement('p');
            liContent.innerHTML = col.header + " - <b>" + sortOrder + "</b>";
            li.appendChild(liContent);
            colListRef.current.appendChild(li);
        }
    }, []);
    const cboFlexGridSortOrder_change = () => {
        flexRef.current.sortOrder = wjGrid.SortOrder[cboFlexGridSortOrderRef.current.value];
    };
    const cboColumns_change = () => {
        if (cboColumnsRef.current.value == "-1")
            cboColumnSortOrderRef.current.setAttribute('disabled', 'disabled');
        else {
            cboColumnSortOrderRef.current.removeAttribute('disabled');
            let selCol = parseInt(cboColumnsRef.current.value);
            cboColumnSortOrderRef.current.value = flexRef.current.columns[selCol].sortOrder == null ? null : wjGrid.SortOrder[flexRef.current.columns[selCol].sortOrder];
        }
    };
    const cboColumnSortOrder_change = () => {
        let selCol = parseInt(cboColumnsRef.current.value);
        let selSortOrder = cboColumnSortOrderRef.current.value;
        if (selSortOrder == 'null')
            selSortOrder = 'Default';
        if (selCol != -1) {
            flexRef.current.columns[selCol].sortOrder = selSortOrder == 'null' ? null : wjGrid.SortOrder[selSortOrder];
            colListRef.current.children[selCol].innerHTML = flexRef.current.columns[selCol].header + " - <b>" + selSortOrder + "</b>";
        }
    };
    return (<main className="container-fluid">
      <div className="panel-group">
        <div className="panel panel-default">
          <div className="panel-heading">
            <h4 className="panel-title">
              Set Sort Order
            </h4>
          </div>
          <div className="panel-body">
            <ul className="list-inline">
              <li>FlexGrid </li>
              <li>
                <select ref={cboFlexGridSortOrderRef} onChange={cboFlexGridSortOrder_change} aria-label='FlexGrid SortOrder'>
                  <option value="AscDesc" selected>AscDesc</option>
                  <option value="DescAsc">DescAsc</option>
                  <option value="AscDescNone">AscDescNone</option>
                  <option value="DescAscNone">DescAscNone</option>
                </select>
              </li>
            </ul>
            <ul className="list-inline">
              <li>Columns </li>
              <li>
                <select ref={cboColumnsRef} onChange={cboColumns_change} aria-label='Select Column'>
                  <option value="-1" selected>--Select Column--</option>
                </select>
              </li>
              <li>
                <select ref={cboColumnSortOrderRef} onChange={cboColumnSortOrder_change} aria-label='Column SortOrder' disabled>
                  <option value="null" selected>Default</option>
                  <option value="AscDesc">AscDesc</option>
                  <option value="DescAsc">DescAsc</option>
                  <option value="AscDescNone">AscDescNone</option>
                  <option value="DescAscNone">DescAscNone</option>
                </select>
              </li>
            </ul>
            <ul className="list-inline" ref={colListRef}>
            </ul>
          </div>
        </div>
      </div>
      <wjcGrid.FlexGrid deferResizing={true} itemsSource={data} initialized={flexInitialized} sortOrder="AscDesc">
        <wjcGrid.FlexGridColumn binding="id" header="ID" width={60} allowSorting={false}/>
        <wjcGrid.FlexGridColumn binding="country" header="Country" sortOrder="AscDescNone"/>
        <wjcGrid.FlexGridColumn binding="sales" header="Sales" sortOrder="DescAsc"/>
        <wjcGrid.FlexGridColumn binding="expenses" header="Expenses"/>
      </wjcGrid.FlexGrid>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
