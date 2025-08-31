import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useRef } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjcCore from '@mescius/wijmo';
import * as wjcGrid from '@mescius/wijmo.react.grid';
import * as wjGrid from '@mescius/wijmo.grid';
import './app.css';
import { data } from './data';
function App() {
    const flexRef = useRef(null);
    const initialized = useEvent((flex) => {
        flexRef.current = flex;
    });
    const printDoc = () => {
        // create PrintDocument
        let doc = new wjcCore.PrintDocument({
            title: "PrintDocument Test",
            copyCss: false // prevent cross-origin issues in jsfiddle
        });
        // add CSS explicitly (since we can't use copyCss in jsfiddle)
        doc.append('<link href="https://maxcdn.bootstrapcdn.com/bootstrap/3.3.7/css/bootstrap.min.css" rel="stylesheet">');
        doc.append('<link href="https://cdn.grapecity.com/wijmo/5.latest/styles/wijmo.min.css" rel="stylesheet">');
        // add some simple text
        doc.append("<h1>Printing Example</h1>");
        doc.append("<p>This document was created using the <b>PrintDocument</b> class.</p>");
        // add a printer-friendly version of a FlexGrid to the document
        doc.append("<p>Here's a FlexGrid rendered as a table:</p>");
        let tbl = renderTable();
        doc.append(tbl);
        // print the document
        doc.print();
    };
    // renders grid as a table
    const renderTable = () => {
        // start table
        let tbl = "<table>";
        // headers
        if (flexRef.current.headersVisibility & wjGrid.HeadersVisibility.Column) {
            tbl += "<thead>";
            for (let r = 0; r < flexRef.current.columnHeaders.rows.length; r++) {
                tbl += renderRow(flexRef.current.columnHeaders, r);
            }
            tbl += "</thead>";
        }
        // body
        tbl += "<tbody>";
        for (let r = 0; r < flexRef.current.rows.length; r++) {
            tbl += renderRow(flexRef.current.cells, r);
        }
        tbl += "</tbody>";
        // done
        tbl += "</table>";
        return tbl;
    };
    const renderRow = (panel, r) => {
        let tr = "", row = panel.rows[r];
        if (row.renderSize > 0) {
            tr += "<tr>";
            for (let c = 0; c < panel.columns.length; c++) {
                let col = panel.columns[c];
                if (col.renderSize > 0) {
                    // get cell style, content
                    let style = "width:" +
                        col.renderSize +
                        "px;" +
                        "text-align:" +
                        col.getAlignment() +
                        ";" +
                        "padding-right: 6px";
                    let content = panel.getCellData(r, c, true);
                    if (!row.isContentHtml && !col.isContentHtml) {
                        content = wjcCore.escapeHtml(content);
                    }
                    // add cell to row
                    if (panel.cellType == wjGrid.CellType.ColumnHeader) {
                        tr +=
                            '<th style="' +
                                style +
                                '">' +
                                content +
                                "</th>";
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
                        tr +=
                            '<td style="' +
                                style +
                                '">' +
                                content +
                                "</td>";
                    }
                }
            }
            tr += "</tr>";
        }
        return tr;
    };
    return (<main className="container-fluid">
      <button className="btn btn-default" onClick={printDoc}>
        Print with PrintDocument
      </button>
      <wjcGrid.FlexGrid itemsSource={data} initialized={initialized}/>
    </main>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
