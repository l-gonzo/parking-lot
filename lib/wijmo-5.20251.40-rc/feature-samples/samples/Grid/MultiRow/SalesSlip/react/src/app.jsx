import 'bootstrap.css';
import '@mescius/wijmo.styles/wijmo.css';
import ReactDOM from 'react-dom/client';
import React, { useState } from 'react';
import useEvent from 'react-use-event-hook';
import * as wjMultiRow from '@mescius/wijmo.react.grid.multirow';
import * as wjPdf from '@mescius/wijmo.pdf';
import * as wjCore from '@mescius/wijmo';
import * as wjGridXlsx from '@mescius/wijmo.grid.xlsx';
import * as wjGridPdf from '@mescius/wijmo.grid.pdf';
import * as wjGridFilter from '@mescius/wijmo.grid.filter';
import './app.css';
import { generateLayoutDef, getSalesSlip } from './data';
const items = new wjCore.CollectionView(getSalesSlip(20), { pageSize: 5 });
const layoutDefinition = generateLayoutDef();
function App() {
    const [cv, setCv] = useState(null);
    const [salesSlip, setSalesSlip] = useState(null);
    const [currentDescription, setCurrentDescription] = useState(null);
    const initSlip = useEvent((slip) => {
        // add a filter to the MultiRow
        new wjGridFilter.FlexGridFilter(slip);
        const cv = slip.collectionView;
        setSalesSlip(slip);
        currentPageChanged(cv);
        cv.pageChanged.addHandler(() => {
            currentPageChanged(cv);
        });
        cv.collectionChanged.addHandler((sender, e) => {
            let unitPrice, quantity;
            if (e.action === wjCore.NotifyCollectionChangedAction.Change &&
                !!e.item) {
                unitPrice = +e.item.unitPrice;
                quantity = +e.item.quantity;
                if (!isNaN(unitPrice) && !isNaN(quantity)) {
                    e.item.amount = unitPrice * quantity;
                }
            }
            else if (e.action === wjCore.NotifyCollectionChangedAction.Reset) {
                currentPageChanged(cv);
            }
        });
        setCv(cv);
    });
    const currentPageChanged = (cv) => {
        let curr = wjCore.format("{current:n0} / {count:n0}", {
            current: cv.pageIndex + 1,
            count: cv.pageCount
        });
        setCurrentDescription(curr);
        if (cv.pageIndex === 0) {
            document.querySelector("#first").setAttribute("disabled", "true");
            document.querySelector("#previous").setAttribute("disabled", "true");
        }
        else {
            document.querySelector("#first").removeAttribute("disabled");
            document.querySelector("#previous").removeAttribute("disabled");
        }
        if (cv.pageIndex === cv.pageCount - 1) {
            document.querySelector("#last").setAttribute("disabled", "true");
            document.querySelector("#next").setAttribute("disabled", "true");
        }
        else {
            document.querySelector("#last").removeAttribute("disabled");
            document.querySelector("#next").removeAttribute("disabled");
        }
    };
    const onGotoPageClick = (command) => {
        if (command === "first") {
            cv.moveToFirstPage();
        }
        else if (command === "previous") {
            cv.moveToPreviousPage();
        }
        else if (command === "next") {
            cv.moveToNextPage();
        }
        else if (command === "last") {
            cv.moveToLastPage();
        }
    };
    const onExportXlsxClick = () => {
        if (salesSlip) {
            wjGridXlsx.FlexGridXlsxConverter.saveAsync(salesSlip, undefined, 'SalesSlip.xlsx');
        }
    };
    const onExportPdfClick = () => {
        let doc = new wjPdf.PdfDocument({
            header: {
                declarative: {
                    text: '\t&[Page]\\&[Pages]'
                }
            },
            footer: {
                declarative: {
                    text: '\t&[Page]\\&[Pages]'
                }
            },
            ended: function (sender, args) {
                wjPdf.saveBlob(args.blob, 'SalesSlip.pdf');
            }
        }), settings = {
            styles: {
                cellStyle: {
                    backgroundColor: '#ffffff',
                    borderColor: '#c6c6c6'
                },
                altCellStyle: {
                    backgroundColor: '#C0FFC0'
                },
                headerCellStyle: {
                    backgroundColor: '#eaeaea'
                }
            }
        };
        wjGridPdf.FlexGridPdfConverter.draw(salesSlip, doc, undefined, undefined, settings);
        doc.end();
    };
    return (<div className="container-fluid">
      <wjMultiRow.MultiRow id="orderDetail" itemsSource={items} layoutDefinition={layoutDefinition} initialized={initSlip}/>
      <div className="pull-right btn-group">
        <button className="btn btn-default" onClick={(e) => onGotoPageClick('first')} id="first">
          <span className="glyphicon glyphicon-fast-backward"></span>
        </button>
        <button className="btn btn-default" onClick={(e) => onGotoPageClick('previous')} id="previous">
          <span className="glyphicon glyphicon-backward"></span>
        </button>
        <button id="current" type="button" className="btn" disabled style={{ width: "100px" }} dangerouslySetInnerHTML={{ __html: currentDescription }}></button>
        <button className="btn btn-default" onClick={(e) => onGotoPageClick('next')} id="next">
          <span className="glyphicon glyphicon-forward"></span>
        </button>
        <button className="btn btn-default" onClick={(e) => onGotoPageClick('last')} id="last">
          <span className="glyphicon glyphicon-fast-forward"></span>
        </button>
      </div>
      <div className="btn-group">
        <button className="btn btn-default" onClick={onExportXlsxClick}>
          Export to Excel
        </button>
        <button className="btn btn-default" onClick={onExportPdfClick}>
          Export to PDF
        </button>
      </div>
    </div>);
}
const container = document.getElementById('app');
if (container) {
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
}
