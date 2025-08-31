import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wijmo from '@mescius/wijmo';
import * as grid from '@mescius/wijmo.grid';
import * as wjGrid from '@mescius/wijmo.react.grid';
import * as wjGauge from '@mescius/wijmo.react.gauge';
import './app.css';
import { data } from './data';
function App() {
    const controlRef = useRef(null);
    const printDoc = () => {
        // create PrintDocument
        let doc = new wijmo.PrintDocument({
            title: 'PrintDocument Test'
        });
        //
        // add some simple text
        doc.append("<h1>Printing Example</h1>");
        doc.append("<p>This document was created using the <b>PrintDocument</b> class.</p>");
        //
        // add existing elements
        doc.append("<h2>Render Existing Elements</h2>");
        doc.append("<p>Check out these gauges:</p>");
        doc.append(document.querySelector("#tblGauge") || '');
        //
        // add a printer-friendly version of a FlexGrid to the document
        doc.append("<h2>Printer-Friendly FlexGrid</h2>");
        doc.append("<p>And here's a FlexGrid rendered as a table:</p>");
        let tbl = renderTable(controlRef.current);
        doc.append(tbl);
        //
        // print the document
        doc.print();
    };
    const printDirect = () => {
        window.print();
    };
    const renderTable = (flex) => {
        // start table
        let tbl = "<table>";
        //
        // headers
        if (flex.headersVisibility & grid.HeadersVisibility.Column) {
            tbl += "<thead>";
            for (let r = 0; r < flex.columnHeaders.rows.length; r++) {
                tbl += renderRow(flex.columnHeaders, r);
            }
            tbl += "</thead>";
        }
        //
        // body
        tbl += "<tbody>";
        for (let r = 0; r < flex.rows.length; r++) {
            tbl += renderRow(flex.cells, r);
        }
        tbl += "</tbody>";
        //
        // done
        tbl += "</table>";
        return tbl;
    };
    const renderRow = (panel, r) => {
        let tr = "", row = panel.rows[r];
        //
        if (row.renderSize > 0) {
            tr += "<tr>";
            //
            panel.columns.forEach((col, c) => {
                if (col.renderSize > 0) {
                    // get cell style, content
                    let style = `width:${col.renderSize}px; text-align:${col.getAlignment()}; padding-right: 6px`;
                    let content = panel.getCellData(r, c, true);
                    //
                    if (!row.isContentHtml && !col.isContentHtml) {
                        content = wijmo.escapeHtml(content);
                    }
                    //
                    // add cell to row
                    if (panel.cellType == grid.CellType.ColumnHeader) {
                        tr += `<th style="${style}">${content}</th>`;
                    }
                    else {
                        // show boolean values as checkboxes
                        let raw = panel.getCellData(r, c, false);
                        if (raw === true) {
                            content = "&#9745;";
                        }
                        else if (raw === false) {
                            content = "&#9744;";
                        }
                        //
                        tr += `<td style="${style}">${content}</td>`;
                    }
                }
            });
            //
            tr += "</tr>";
        }
        //
        return tr;
    };
    const initialized = useEvent((control) => {
        controlRef.current = control;
    });
    return (<div className="container-fluid">
      <p>
        <button className="btn btn-default" onClick={printDoc}>Print with PrintDocument</button>
        <button className="btn btn-default" onClick={printDirect}>Print directly</button>
      </p>

      <p>Radial gauges:</p>
      <table id="tblGauge">
        <tr>
          <td>
            <wjGauge.RadialGauge value={20} isReadOnly={false}>
            </wjGauge.RadialGauge>
          </td>
          <td>
            <wjGauge.RadialGauge value={80} isReadOnly={false}>
            </wjGauge.RadialGauge>
          </td>
        </tr>
      </table>

      <p>FlexGrid:</p>
      <wjGrid.FlexGrid initialized={initialized} itemsSource={data}/>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
